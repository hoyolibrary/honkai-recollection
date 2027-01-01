import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import { MainMissionExtractor } from "../extract/mission/MainMissionExtractor";
import { buildChronicleGraph } from "../extract/mission/chronicleGraph";
import TextMap from "../text";
import { discoverHsrTextMapLangs } from "../textmapFiles";

const discovered = discoverHsrTextMapLangs(await fs.readdir("./data/TextMap"));
Object.assign(TextMap.textmapPartMap, discovered.textmapPartMap);
for (const lang of process.argv.includes("--all") ? discovered.langs : ["CHS"]) {
  const extractor = new MainMissionExtractor(lang);
  await extractor.init();
  const missions = extractor.getMainMissions();
  const legacy = extractor.getExtractedData(missions);
  // 对照目录归属，覆盖原始任务地图错误、无编年史子图、主图地图冲突和子世界拆分。
  const catalog = legacy.combos.flatMap(c => c.data.kind === "chapter" ? [c.data] : []);
  const chapterWorld = (id: number) => catalog.find(c => c.id === id)!.worldId;
  assert.equal(chapterWorld(801411), 201);
  assert.equal(chapterWorld(802001), 301);
  assert.equal(chapterWorld(601101), 401);
  assert.equal(chapterWorld(803601), 501);
  assert.equal(chapterWorld(802701), 100);
  assert.equal(chapterWorld(601041), undefined);
  assert.equal(chapterWorld(105005), 601);
  assert.deepEqual(catalog.filter(c => c.worldId === 602).map(c => c.id).sort(),
    [105007, 105008, 105009, 105010, 105011, 804501, 804601, 804701, 804801]);
  const next = await buildChronicleGraph(extractor, missions, legacy);
  assert.ok(next, "需要正式 Config/Chronicle");
  const end = next.endmost;
  assert.ok(end?.presentation);
  assert.equal(end.chapterId, 104009);
  assert.equal(end.siblingChapterId, 103001);
  assert.deepEqual(catalog.filter(c => c.isEndmost).map(c => c.id), [end.chapterId]);
  assert.deepEqual(new Set(end.nodes.map(n => n.id)), new Set(legacy.nodes.filter(n => n.data.isEndmost).map(n => n.id)));
  assert.deepEqual(end.sequence, [1033802, 1033803, 1033804, 1033805, 1033806, 1033800, 1033807, 1033808, 1033801]);
  assert.deepEqual(end.nodes.filter(n => n.hideSubMissionId).map(n => n.id).sort(), [1033101, 1033102, 10341011]);
  assert.equal(end.presentation.convergence, 1033807);
  assert.equal(end.nodes.find(n => n.id === end.presentation!.convergence)?.beforeSubMissionId, 103380701);
  assert.deepEqual(end.nodes.find(n => n.id === 1033807)?.missionIds, [1033807, 1033001, 1033101]);
  assert.equal(end.presentation.expanded.rows.flatMap(row => row.ids).filter(Boolean).length, 32);
  assert.equal(end.presentation.merged.rows.flatMap(row => row.ids).filter(Boolean).length, 29);
  assert.deepEqual(end.presentation.expanded.readingOrder, end.sequence);
  assert.deepEqual(end.presentation.merged.readingOrder.slice(-4), [1033807, 1034101, 1033808, 1033801]);
  assert.deepEqual(end.presentation.comparisons.flatMap(c => c.ids).sort(), [1033101, 1033102, 10341011]);
  const old = new Map(legacy.nodes.map(n => [n.id, n.data]));
  assert.ok(next.related[1000201].includes(1000203));
  assert.ok(next.related[2011103].includes(2011104));
  const ids = new Set(next.nodes.map(n => n.id));
  const chapters = next.combos.flatMap(c => c.data.kind === "chapter" ? [c.data] : []);
  const chapterIds = new Set(chapters.map(c => c.id));
  assert.equal(ids.size, next.nodes.length);
  assert(next.mainTrackIds.includes(1030101));
  assert(next.mainTrackIds.every(id => ids.has(id)));
  const lanes = next.combos.flatMap(c => c.data.kind === "storyline" ? [c.data] : []);
  assert.equal(lanes.length, 44);
  const members = lanes.flatMap(l => l.missionIds);
  assert.equal(members.length, 57);
  assert(members.every(id => !next.mainTrackIds.includes(id)));
  assert.equal(new Set(members).size, members.length);
  assert.deepEqual(lanes.find(l => l.id === 1040308)?.missionIds, [1040308]);
  assert.deepEqual(lanes.find(l => l.id === 1034101)?.missionIds, [1034103]);
  assert.deepEqual(lanes.find(l => l.id === 1034102)?.missionIds, [1034105]);
  assert.deepEqual(lanes.find(l => l.id === 1034103)?.missionIds, [1034107]);
  assert.equal(chapterIds.size, chapters.length);
  assert.deepEqual(chapters.flatMap(c => c.missionIds).sort(), [...ids].sort());
  for (const {source, target} of next.edges) assert.ok(ids.has(source) && ids.has(target));
  for (const {source, target} of next.chapterEdges) assert.ok(chapterIds.has(source) && chapterIds.has(target));
  assert.deepEqual(chapters.find(c => c.id === 105007)?.missionIds, [1054526,1054520,1054522,1054523,1054524,1054527,1054528]);
  assert.ok(next.nodes.find(n => n.id === 1030101)?.data.icon?.endsWith("/1030101_{F#f}{M#m}.png"));
  assert.ok(old.get(1030101)?.isEndmost);
  const oldEdges = new Set(legacy.edges.map(e => e.source + ":" + e.target));
  console.log(lang, JSON.stringify({
    legacy: [legacy.nodes.length, legacy.edges.length],
    config: [next.nodes.length, next.edges.length],
    chapters: chapters.length, chapterEdges: next.chapterEdges.length,
    sharedEdges: next.edges.filter(e => oldEdges.has(e.source + ":" + e.target)).length,
    added: next.nodes.filter(n => !old.has(n.id)).map(n => n.id),
    moved: next.nodes.filter(n => old.has(n.id) && old.get(n.id)?.chapterId !== n.data.chapterId).length,
    changedImages: next.nodes.filter(n => old.has(n.id) && old.get(n.id)?.icon !== n.data.icon).map(n => n.id),
  }));
  const folder = path.join("output", lang, "mission");
  await fs.mkdir(folder, { recursive: true });
  await fs.writeFile(path.join(folder, "graph-config.json"), JSON.stringify(next));
}
