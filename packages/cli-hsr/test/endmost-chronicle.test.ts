import assert from "node:assert/strict";
import { test } from "node:test";
import { MainMissionExtractor } from "../extract/mission/MainMissionExtractor";
import type { EndmostChronicle, MainMission } from "../schema/MainMission";
import TextMap from "../text";

function endmost(id: number): EndmostChronicle {
  return {
    PHFMCACHFIJ: id,
    LGPDIDLJFOI: { Hash: BigInt(id) },
    GFOGDOBBJAF: { Hash: BigInt(id + 1) },
    FBKAMIHGLFK: "SpriteOutput/Chronicle/1033800_3_m.png",
    LDIHBHDHOMF: "SpriteOutput/Chronicle/1033800_3_f.png",
    PCFNMMOAGLA: [], OFABOLACEEN: [],
  };
}

test("独立终末条目按任务包首个有效章节归属，同 ID 终末不重复，主线关系不变", t => {
  t.mock.method(TextMap, "getText", (_lang: string, hash?: bigint) => hash == null ? "" : String(hash));
  const extractor = new MainMissionExtractor("CHS");
  const anchor: MainMission = {
    MainMissionID: 10, Type: "Main", WorldID: 401, ChapterID: 1, DisplayPriority: 10,
    TakeOperation: "And", BeginOperation: "And", TakeParam: [], BeginParam: [],
    NextMainMissionList: [], NextTrackMainMission: 20, MissionPack: 7, RewardID: 8, SubRewardList: [9],
  };
  extractor.mainMissions = [anchor, { ...anchor, MainMissionID: 20, ChapterID: 2, Name: { Hash: 20n }, NextTrackMainMission: undefined }];
  extractor.missionChapterConfigs = [1, 2].map(ID => ({
    ID, ChapterType: "Normal", LinkChapterList: [], ChapterDisplayPriority: ID,
    ChapterIconPath: "", ChapterFigureIconPath: "", OriginMainMission: ID * 10,
  }));
  extractor.endmostChronicles = [endmost(10), endmost(201)];
  extractor.endmostMissionPacks = [{ MissionPack: 201, MainMissionIdList: [999, 10, 20] }];

  const graph = extractor.getExtractedData();
  assert.deepEqual(graph.nodes.map(n => n.id), [10, 201, 20]);
  assert.deepEqual(graph.edges, [{ source: 10, target: 20, kind: "track" }]);
  const chapter = graph.combos.find(c => c.id === 1)?.data;
  assert.ok(chapter?.kind === "chapter");
  assert.deepEqual(chapter.missionIds, [10, 201]);
  const mission = graph.nodes[1].data;
  assert.equal(mission.isEndmost, true);
  assert.equal(mission.chapterId, 1);
  assert.equal(mission.worldId, 401);
  assert.equal(mission.name, "201");
  assert.equal(mission.desc, "202");
  assert.ok(mission.icon?.endsWith("/1033800_3_{F#f}{M#m}.png"));
  assert.equal(mission.missionPack, undefined);
  assert.equal(mission.rewardId, undefined);
  assert.deepEqual(mission.subRewardList, []);
  assert.deepEqual(extractor.getExtractedData(), graph);
});

test("无可用任务包的终末条目仍保留，报告缺失归属", t => {
  const warn = t.mock.method(console, "warn", () => {});
  const extractor = new MainMissionExtractor("CHS");
  extractor.endmostChronicles = [endmost(201)];
  const graph = extractor.getExtractedData();
  assert.equal(warn.mock.callCount(), 1);
  assert.deepEqual(graph.nodes.map(n => n.id), [201]);
  assert.equal(graph.nodes[0].data.chapterId, undefined);
  assert.deepEqual(graph.edges, []);
});
