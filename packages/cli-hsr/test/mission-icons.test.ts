import assert from "node:assert/strict";
import { test } from "node:test";
import { MainMissionExtractor } from "../extract/mission/MainMissionExtractor";

function icons(...files: string[]) {
  const listing = files.map(file => `2026/12/23 10:09:27  12345  ${file}`).join("\r\n");
  const map = MainMissionExtractor.buildMainMissionIconMap(listing);
  return (id: number) => map.get(id)?.split("/").pop();
}

test("4.8 编年史按手工映射分配图片，跳过副本任务", () => {
  const icon = icons("1054800_1f.png", "1054800_1m.png", "1054800_2.png",
    "1054800_3.png", "1054800_4m.png", "1054800_4f.png");
  assert.equal(icon(1054800), "1054800_1{F#f}{M#m}.png");
  assert.equal(icon(1054801), undefined);
  assert.equal(icon(1054802), "1054800_2.png");
  assert.equal(icon(1054803), "1054800_3.png");
  assert.equal(icon(1054804), "1054800_4{F#f}{M#m}.png");
});

test("规范文件优先，保留旧别名和实际性别后缀大小写", () => {
  const icon = icons("1054800_1m.png", "1054800.png", "1054800_4F.png",
    "10540000.png", "1040206_F.png", "1040206_M.png");
  assert.equal(icon(1054800), "1054800.png");
  assert.equal(icon(1054804), "1054800_4F.png");
  assert.equal(icon(1054000), "10540000.png");
  assert.equal(icon(1040206), "1040206_{F#F}{M#M}.png");
});

test("缺图时不生成地址，未映射的序号不归给同前缀任务", () => {
  const icon = icons("1054800_2.png", "1033800_1.png");
  assert.equal(icon(1054800), undefined);
  assert.equal(icon(1054802), "1054800_2.png");
  assert.equal(icon(1054804), undefined);
  assert.equal(icon(1033800), undefined);
});
