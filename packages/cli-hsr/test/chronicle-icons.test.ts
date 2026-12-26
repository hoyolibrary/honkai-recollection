import assert from "node:assert/strict";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { test, type TestContext } from "node:test";
import { loadMissionIcons } from "../extract/mission/chronicleIcons";
import { MainMissionExtractor } from "../extract/mission/MainMissionExtractor";

const subPath = "Config/Chronicle/ChronicleSubGraph_517.json";
const main = { NodeList: [{ SubGraphPath: subPath, NodeNameParam: 105011, ImagePath: "SpriteOutput/Chronicle/cover.png" }] };

async function fixture(t: TestContext) {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), "hsr-icons-"));
  t.after(() => fs.rm(root, { recursive: true, force: true }));
  const write = async (file: string, json: unknown) => {
    const dir = path.join(root, "Config", "Chronicle");
    await fs.mkdir(dir, { recursive: true });
    await fs.writeFile(path.join(dir, file), JSON.stringify(json));
  };
  const fallback = t.mock.fn(async () => MainMissionExtractor.buildMainMissionIconMap("1054800_1f.png\n1054800_2.png"));
  return { write, fallback, load: () => loadMissionIcons(root, fallback) };
}

test("目录不存在、只有 beta 主图和中间包时，沿用整套桶文件名与别名匹配", async t => {
  const { load, write, fallback } = await fixture(t);
  assert.ok((await load()).get(1054800)?.endsWith("/1054800_1f.png"));
  await write("ChronicleMainGraph_beta.json", main);
  await write("ChronicleMiddleMissionPack.json", {});
  assert.ok((await load()).get(1054802)?.endsWith("/1054800_2.png"));
  assert.equal(fallback.mock.callCount(), 2);
});

test("只跟随主图声明的子图，按 NodeNameParam 选图，不使用封面、任务范围或桶内同名图", async t => {
  const { load, write, fallback } = await fixture(t);
  await write("ChronicleMainGraph.json", main);
  const node = (id: number, file?: string, female?: string) => ({
    ID: 17, NodeType: "MissionMain", NodeNameParam: id, LastMission: id + 1,
    ImagePath: file && `SpriteOutput/Chronicle/${file}.png`,
    ImagePathFemale: female && `SpriteOutput/Chronicle/${female}.png`,
  });
  await write(path.basename(subPath), { NodeList: [
    node(1054800, "1054800_1m", "1054800_1f"), node(1054802),
    node(1040206, "1040206_M", "1040206_F"), node(1040531, "316_m", "316_f"),
    node(2022103, "2022105"), node(1040501, "1040501", "1040501"),
    node(10, undefined, "only_f"), { ...node(20, "side"), NodeType: "MissionSide" },
    { ...node(30, "line"), NodeType: "LineNode" },
  ] });
  await write("ChronicleSubGraph_9999.json", { NodeList: [node(1054802, "unused")] });
  const icons = await load();
  assert.deepEqual([...icons].map(([id, icon]) => [id, icon?.split("/").pop()]), [
    [1054800, "1054800_1{F#f}{M#m}.png"], [1040206, "1040206_{F#F}{M#M}.png"],
    [1040531, "316_{F#f}{M#m}.png"], [2022103, "2022105.png"], [1040501, "1040501.png"],
    [10, "only_f.png"], [20, "side.png"],
  ]);
  assert.equal(fallback.mock.callCount(), 0);
});

test("正式图没有任何任务图片时仍不查询桶", async t => {
  const { load, write, fallback } = await fixture(t);
  await write("ChronicleMainGraph.json", main);
  await write(path.basename(subPath), { NodeList: [{ NodeType: "MissionMain", NodeNameParam: 1054800 }] });
  assert.equal((await load()).size, 0);
  assert.equal(fallback.mock.callCount(), 0);
});

test("主图或子图残缺、越界引用、同一任务配图冲突均报错，不触发桶查询", async t => {
  const { load, write, fallback } = await fixture(t);
  const file = "ChronicleMainGraph.json";
  await write(file, main);
  await assert.rejects(load, /ChronicleSubGraph_517/);
  await write(path.basename(subPath), {});
  await assert.rejects(load, /ChronicleSubGraph_517/);
  const task = { NodeNameParam: 7, NodeType: "MissionMain", ImagePath: "SpriteOutput/Chronicle/a.png" };
  await write(path.basename(subPath), { NodeList: [task, { ...task, ImagePath: "SpriteOutput/Chronicle/b.png" }] });
  await assert.rejects(load, /冲突/);
  await write(file, { NodeList: [{ SubGraphPath: "../" + subPath }] });
  await assert.rejects(load, /路径无效/);
  await write(file, { NodeList: [] });
  await assert.rejects(load, /ChronicleMainGraph/);
  assert.equal(fallback.mock.callCount(), 0);
});

test("孤立的正式子图不能切换到桶模式", async t => {
  const { load, write, fallback } = await fixture(t);
  await write(path.basename(subPath), {});
  await assert.rejects(load, /缺少 ChronicleMainGraph/);
  assert.equal(fallback.mock.callCount(), 0);
});
