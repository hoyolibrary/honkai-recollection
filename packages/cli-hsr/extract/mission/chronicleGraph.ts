import fs from "node:fs/promises";
import type { HsrMainMission, HsrMainMissionChapter } from "@game/games/hsr/mission";
import type { HsrMainMissionGraph, HsrMainMissionEdge } from "@game/games/hsr/mission/graph";
import type { MainMissionExtractor } from "./MainMissionExtractor";
import { taskIcon, type ChronicleNode } from "./chronicleIcons";
import { getUrl } from "../../url";
import { extractEndmost } from "./endmost";
import TextMap from "../../text";

export interface ChronicleGraph extends HsrMainMissionGraph {
  endmost?: ReturnType<typeof extractEndmost>;
  mainTrackIds: number[];
  chapterEdges: HsrMainMissionEdge[];
  positions: Record<string, [number, number]>;
  related: Record<number, number[]>;
  covers: Record<number, string | undefined>;
}

// ID 只在单张图内有效。只穿过连接节点，遇到下一张卡片即停止。
// ConnectionList 表示展示连线，LogicConnectionList 和 LastMission 不参与连线。
export function connections(nodes: ChronicleNode[], cards: Map<number, number>, bridges: string[]) {
  const byId = new Map(nodes.map(n => [n.ID, n]));
  if (byId.size !== nodes.length) throw new Error("编年史节点 ID 重复");
  const edges: HsrMainMissionEdge[] = [];
  for (const [id, source] of cards) {
    const seen = new Set([id]);
    const targets = new Set<number>();
    function follow(next: number) {
      if (seen.has(next)) return;
      seen.add(next);
      const node = byId.get(next);
      if (!node) throw new Error(`编年史连线缺少端点 ${id} → ${next}`);
      const target = cards.get(next);
      if (target != null) targets.add(target);
      else if (bridges.includes(node.NodeType ?? "")) node.ConnectionList.forEach(e => follow(e.ID));
    }
    byId.get(id)!.ConnectionList.forEach(e => follow(e.ID));
    for (const target of targets) edges.push({ source, target, kind: "track" });
  }
  return edges;
}

export async function buildChronicleGraph(extractor: MainMissionExtractor, missions: HsrMainMission[], legacy: HsrMainMissionGraph) {
  const config = extractor.chronicle;
  if (!config) return;
  const result: ChronicleGraph = { nodes: [], combos: [], edges: [], mainTrackIds: [], chapterEdges: [], positions: {}, covers: {}, related: {} };
  const chapters = new Map(legacy.combos.flatMap(({data}) => data.kind === "chapter" ? [[data.id, data] as const] : []));
  const byId = new Map(missions.map(m => [m.id, m]));
  const main = new Map(extractor.mainMissions.map(row => [row.MainMissionID, row]));
  const conclusions = new Map(extractor.chronicleConclusions.map(row => [row.MissionID, row.MissionConclusion?.Hash]));
  const lines = new Map(extractor.storyLineConfigs.map(row => [row.StoryLineID, row]));
  const packs = await fs.readFile("./data/Config/Chronicle/ChronicleMiddleMissionPack.json", "utf8")
    .then(text => JSON.parse(text).MissionPackList as { MissionID: number; PackMissionList: { PackMissionID: number }[] }[])
    .catch((error: NodeJS.ErrnoException) => {
      if (error.code === "ENOENT") return [];
      throw error;
    });
  const chapterCards = new Map<number, number>();
  const included = new Set<number>();
  for (const entry of config.chapters) {
    if (!entry.SubGraphPath && entry.NodeType !== "PenaconyEndmostEntry") continue;
    const chapter = chapters.get(entry.NodeNameParam!);
    if (!chapter) throw new Error(`编年史章节不存在：${entry.NodeNameParam}`);
    chapterCards.set(entry.ID, chapter.id);
    result.positions[`chapter:${chapter.id}`] = [entry.PosX ?? 0, entry.PosY ?? 0];
    result.covers[chapter.id] = taskIcon(entry);
    if (!entry.SubGraphPath) {
      // 终末入口没有子图，使用原有独立章节，绝不把其他章的同 ID 终末条目覆盖到普通卡片。
      if (result.endmost) throw new Error("存在多个终末入口，需要分别确定卡片归属");
      result.endmost = extractEndmost(extractor, entry, config.chapters);
      const members = new Set(chapter.missionIds);
      result.combos.push({ id: chapter.id, data: chapter });
      result.nodes.push(...legacy.nodes.filter(n => members.has(n.id)));
      result.edges.push(...legacy.edges.filter(e => members.has(e.source) && members.has(e.target)));
      continue;
    }
    const sub = config.subgraphs.get(entry.SubGraphPath)!;
    const cards = new Map<number, number>();
    const worldId = entry.World ?? chapter.worldId;
    const ordered = sub.NodeList.filter(n => n.NodeType !== "LineNode")
      .sort((a, b) => (a.PosX ?? 0) - (b.PosX ?? 0) || (a.PosY ?? 0) - (b.PosY ?? 0));
    for (const n of ordered) {
      const id = n.NodeNameParam!;
      const m = byId.get(id);
      if (!m || included.has(id) || !["MissionMain", "MissionSide"].includes(n.NodeType ?? "")) {
        throw new Error(`${entry.SubGraphPath} 的任务缺失、重复或类型未知：${n.ID} / ${id}`);
      }
      included.add(id);
      if (n.NodeType === "MissionMain" && !n.BelongingLine) result.mainTrackIds.push(id);
      cards.set(n.ID, id);
      result.positions[`mission:${id}`] = [n.PosX ?? 0, n.PosY ?? 0];
      const data = { ...m, chapterId: chapter.id, worldId, order: cards.size - 1, icon: taskIcon(n) || "",
        isEndmost: false, missionPack: undefined };
      if (m.isEndmost) {
        data.name = TextMap.getText(extractor.lang, main.get(id)?.Name?.Hash);
        data.desc = TextMap.getText(extractor.lang, conclusions.get(id));
      }
      // 仅记录明确列出的关联，不按首尾 ID 区间推断中间任务，也不增加展示连线。
      const packed = packs.find(p => p.MissionID === id)?.PackMissionList.map(p => p.PackMissionID) ?? [];
      const refs = new Set([...packed, n.LastMission].filter((ref): ref is number => !!ref && ref !== id && byId.has(ref)));
      if (refs.size) result.related[id] = [...refs];
      result.nodes.push({ id, data });
    }
    // LineNode.NodeNameParam 是 StroyLineUIData 的键，成员由本子图的 BelongingLine 标明。
    // 同一张图内会复用线号（如 104003），按横坐标用下一段同号视角划界。
    const markers = sub.NodeList.filter(n => n.NodeType === "LineNode" && n.BelongingLine)
      .sort((a, b) => (a.PosX ?? 0) - (b.PosX ?? 0));
    for (const line of markers) {
      const id = line.NodeNameParam!;
      const row = lines.get(id);
      if (!row) throw new Error(`${entry.SubGraphPath} 缺少视角配置：${id}`);
      const next = markers.find(m => m.BelongingLine === line.BelongingLine && (m.PosX ?? 0) > (line.PosX ?? 0));
      const missionIds = ordered.filter(n => n.BelongingLine === line.BelongingLine &&
        (n.PosX ?? 0) >= (line.PosX ?? 0) && (!next || (n.PosX ?? 0) < (next.PosX ?? 0)))
        .map(n => cards.get(n.ID)!);
      result.combos.push({ id, data: {
        kind: "storyline", id, missionIds, name: TextMap.getText(extractor.lang, row.Name?.Hash),
        icon: getUrl(row.IconPath ?? ""), chronicleIcon: getUrl(row.ChronicleIconPath ?? ""),
        mediumImg: getUrl(row.MediumImgPath ?? ""), color: row.Color,
      } });
    }
    const startMission = cards.get(sub.StartNodeID);
    if (!startMission) throw new Error(`编年史起点无效：${entry.SubGraphPath}`);
    const endMission = ordered.find(n => (n.LastMission ?? n.NodeNameParam) === entry.FinishMission)?.NodeNameParam;
    const data: HsrMainMissionChapter = { ...chapter, worldId, startMission, endMission, missionIds: [...cards.values()] };
    result.combos.push({ id: chapter.id, data });
    result.edges.push(...connections(sub.NodeList, cards, ["LineNode"]));
  }
  result.chapterEdges = connections(config.chapters, chapterCards, ["WorldNode", "DotNode"]);
  return result;
}
