import type { MainMissionExtractor } from "./MainMissionExtractor";
import type { ChronicleNode } from "./chronicleIcons";
import { penaconyPresentation } from "../manual/endmostPresentation";

export interface EndmostNode {
  id: number;
  lastMissionId?: number;
  beforeSubMissionId?: number;
  hideSubMissionId?: number;
  connectionIds: number[];
  missionIds: number[];
  OFABOLACEEN: number[];
}

// 后继表只描述终末主线。非单链或出现断点时保留原始字段，放弃推算专用排版。
function readSequence(nodes: EndmostNode[]) {
  const next = new Map<number, number>();
  const targets = new Set<number>();
  for (const node of nodes) {
    if (!node.connectionIds.length) continue;
    const [target] = node.connectionIds;
    if (node.connectionIds.length !== 1 || targets.has(target)) return;
    next.set(node.id, target);
    targets.add(target);
  }
  const heads = [...next.keys()].filter(id => !targets.has(id));
  if (heads.length !== 1) return;
  const ids = [heads[0]];
  while (next.has(ids.at(-1)!)) {
    const last = ids.at(-1)!;
    ids.push(next.get(last)!);
    next.delete(last);
  }
  if (!next.size) return ids;
}

export function extractEndmost(extractor: MainMissionExtractor, entry: ChronicleNode, chapters: ChronicleNode[]) {
  const packs = new Map(extractor.endmostMissionPacks.map(p => [p.MissionPack, p.MainMissionIdList]));
  const nodes: EndmostNode[] = extractor.endmostChronicles.map(row => ({
    id: row.PHFMCACHFIJ,
    lastMissionId: row.KEMBKKLCPBD,
    beforeSubMissionId: row.JMEJCLEBFHN,
    hideSubMissionId: row.FPGMJLNEJCF,
    connectionIds: row.PCFNMMOAGLA,
    missionIds: packs.get(row.PHFMCACHFIJ) ?? [],
    OFABOLACEEN: row.OFABOLACEEN,
  }));
  const ids = new Set(nodes.map(n => n.id));
  if (ids.size !== nodes.length || nodes.some(n => !n.id || n.connectionIds.some(id => !ids.has(id)))) {
    throw new Error("终末编年史节点重复或后继缺失");
  }
  const fork = chapters.find(n => n.NodeType === "DotNode" && n.ConnectionList.some(c => c.ID === entry.ID));
  const sibling = chapters.find(n => n.SubGraphPath && n.World === entry.World && fork?.ConnectionList.some(c => c.ID === n.ID));
  const sequence = readSequence(nodes);
  const hidden = nodes.filter(n => n.hideSubMissionId);
  const gates = new Set(hidden.map(n => n.hideSubMissionId));
  // 同一子任务同时触发旧卡隐藏和新卡出现。仅在终末链上能唯一匹配时推断汇合点。
  const matches = nodes.filter(n => n.beforeSubMissionId && gates.has(n.beforeSubMissionId) && sequence?.includes(n.id));
  const convergence = gates.size === 1 && matches.length === 1 ? matches[0].id : undefined;
  const presentation = sequence && convergence
    ? penaconyPresentation(nodes, sequence, convergence) : undefined;
  if (!presentation) console.warn("终末编年史配置已变化，仅输出原始条目和关系，请复核展示布局");
  return { chapterId: entry.NodeNameParam!, siblingChapterId: sibling?.NodeNameParam, nodes, sequence, presentation };
}
