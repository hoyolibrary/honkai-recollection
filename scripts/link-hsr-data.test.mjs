import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { test } from "node:test";

const required = ["Config", "Story", "ExcelOutput", "TextMap"];
const directoryLink = process.platform === "win32" ? "junction" : "dir";

function workspace(t, { legacy = false } = {}) {
  const temp = fs.realpathSync(os.tmpdir());
  const cwd = fs.mkdtempSync(path.join(temp, "link-hsr-data-"));
  t.after(() => {
    assert.equal(path.dirname(fs.realpathSync(cwd)), temp);
    fs.rmSync(cwd, { recursive: true, force: true });
  });
  execFileSync("git", ["init", "-q"], { cwd });
  fs.copyFileSync(new URL("../.gitignore", import.meta.url), path.join(cwd, ".gitignore"));
  fs.mkdirSync(path.join(cwd, "scripts"));
  for (const script of ["hsr-data.mjs", "link-hsr-data.mjs", "use-hsr-data.mjs"]) {
    fs.copyFileSync(new URL(script, import.meta.url), path.join(cwd, "scripts", script));
  }
  const entry = path.join(cwd, "hsr-data");
  if (!legacy) {
    fs.mkdirSync(entry);
    fs.writeFileSync(path.join(entry, ".gitkeep"), "");
  }
  const upstream = path.join(cwd, "extern", "TurnBasedGameData");
  const other = path.join(cwd, "other source");
  const links = ["cli-hsr", "scenario-parser"].map(name => path.join(cwd, "packages", name, "data"));
  for (const link of links) {
    fs.mkdirSync(path.dirname(link), { recursive: true });
    fs.symlinkSync("../../hsr-data", link, "dir");
  }
  for (const target of [upstream, other]) {
    for (const dir of required) {
      fs.mkdirSync(path.join(target, dir), { recursive: true });
    }
    fs.writeFileSync(path.join(target, "ExcelOutput", "MainMission.json"), JSON.stringify([path.basename(target)]));
  }
  fs.mkdirSync(path.join(upstream, "Stages"));
  fs.writeFileSync(path.join(upstream, "Stages", "example.json"), "[]");
  if (legacy) fs.symlinkSync(upstream, entry, directoryLink);

  function command(...args) {
    return spawnSync(process.execPath, args, { cwd, encoding: "utf8" });
  }
  function link(...args) {
    const result = command("scripts/link-hsr-data.mjs", ...args);
    assert.equal(result.status, 0, result.stderr);
    return result.stdout;
  }
  function reject(...args) {
    const result = command("scripts/link-hsr-data.mjs", ...args);
    assert.equal(result.status, 1, result.stdout);
    return result.stderr;
  }
  function checkTarget(target) {
    assert.ok(fs.lstatSync(entry).isDirectory());
    assert.ok(fs.lstatSync(path.join(entry, ".gitkeep")).isFile());
    for (const dir of [...required, "Stages"]) {
      const source = path.join(target, dir);
      const item = path.join(entry, dir);
      if (!fs.existsSync(source)) {
        assert.equal(fs.lstatSync(item, { throwIfNoEntry: false }), undefined);
        continue;
      }
      assert.ok(fs.lstatSync(item).isSymbolicLink(), dir);
      for (const file of links) {
        assert.equal(fs.realpathSync(path.join(file, dir)), fs.realpathSync(source));
      }
    }
    for (const file of links) {
      assert.equal(fs.realpathSync(file), entry);
      const mission = path.join(file, "ExcelOutput", "MainMission.json");
      assert.deepEqual(JSON.parse(fs.readFileSync(mission, "utf8")), [path.basename(target)]);
    }
  }
  return { cwd, links, entry, upstream, other, link, reject, command, checkTarget };
}

test("切换和断开只调整受管的顶层目录链接，Git 只收录占位文件", t => {
  const { cwd, links, entry, upstream, other, link, command, checkTarget } = workspace(t);
  const local = path.join(entry, "notes.txt");
  fs.writeFileSync(local, "local");
  assert.match(link("--status"), /pnpm data:link/);
  assert.match(command("--import", "./scripts/use-hsr-data.mjs", "-e", "").stderr, /pnpm data:link/);
  link();
  link();
  checkTarget(upstream);
  const visible = execFileSync("git", ["ls-files", "--others", "--exclude-standard", "--", "hsr-data"], { cwd, encoding: "utf8" });
  assert.equal(visible.trim(), "hsr-data/.gitkeep");
  link("--target", other);
  assert.ok(link("--status").includes(other));
  checkTarget(other);
  link();
  checkTarget(upstream);
  link("--unlink");
  assert.match(link("--status"), /pnpm data:link/);
  assert.deepEqual(fs.readdirSync(entry).sort(), [".gitkeep", "notes.txt"]);
  assert.equal(fs.readFileSync(local, "utf8"), "local");
  for (const file of links) assert.equal(fs.readlinkSync(file).replaceAll("\\", "/"), "../../hsr-data");
  for (const dir of [upstream, other]) assert.ok(fs.existsSync(path.join(dir, "ExcelOutput", "MainMission.json")));
  assert.ok(fs.existsSync(path.join(upstream, "Stages", "example.json")));
});

test("Git 首次检出后两个包都能读取占位目录，无需先初始化数据子模块", t => {
  const { cwd, entry, links } = workspace(t);
  const git = (...args) => execFileSync("git", ["-c", "core.symlinks=true", ...args], { cwd, encoding: "utf8" });
  git("add", "--", "hsr-data/.gitkeep", "packages/cli-hsr/data", "packages/scenario-parser/data");
  assert.equal(git("ls-files", "--stage").match(/^120000 /gm)?.length, 2);
  for (const link of links) fs.unlinkSync(link);
  fs.unlinkSync(path.join(entry, ".gitkeep"));
  fs.rmdirSync(entry);
  git("checkout-index", "--all");
  for (const link of links) {
    assert.ok(fs.statSync(link).isDirectory());
    assert.deepEqual(fs.readdirSync(link), [".gitkeep"]);
  }
});

test("拒绝循环与缺少必要目录的目标，样本读取失败恢复原入口", t => {
  const { entry, links, upstream, other, link, reject, checkTarget } = workspace(t);
  link();
  for (const file of [entry, ...links]) assert.match(reject("--target", file), /入口本身/);
  fs.unlinkSync(path.join(other, "ExcelOutput", "MainMission.json"));
  assert.match(reject("--target", other), /MainMission/);
  checkTarget(upstream);
  fs.rmdirSync(path.join(other, "Story"));
  assert.match(reject("--target", other), /Story/);
  assert.ok(link("--status").includes(upstream));
});

test("不接管与受管目录同名的文件、目录或链接", t => {
  const { entry, other, reject } = workspace(t);
  const config = path.join(entry, "Config");
  fs.writeFileSync(config, "local");
  assert.match(reject(), /不受脚本管理/);
  assert.equal(fs.readFileSync(config, "utf8"), "local");
  fs.unlinkSync(config);
  fs.mkdirSync(config);
  assert.match(reject(), /不受脚本管理/);
  assert.ok(fs.lstatSync(config).isDirectory());
  fs.rmdirSync(config);
  fs.symlinkSync(path.join(other, "Config"), config, directoryLink);
  assert.match(reject(), /不受脚本管理/);
  assert.match(reject("--unlink"), /不受脚本管理/);
  assert.equal(fs.realpathSync(config), path.join(other, "Config"));
  assert.deepEqual(fs.readdirSync(entry).sort(), [".gitkeep", "Config"]);
});

test("不接管没有管理记录的旧根链接", t => {
  const { entry, upstream, reject } = workspace(t, { legacy: true });
  assert.match(reject(), /不受脚本管理/);
  assert.match(reject("--unlink"), /不受脚本管理/);
  assert.equal(fs.realpathSync(entry), upstream);
});

test("迁移有记录的旧根链接时不向数据源写入占位文件", t => {
  const { cwd, upstream, link, checkTarget } = workspace(t, { legacy: true });
  const state = path.join(cwd, ".git", "hsr-data");
  fs.mkdirSync(state);
  fs.writeFileSync(path.join(state, "target.json"), JSON.stringify(upstream));
  link();
  checkTarget(upstream);
  assert.equal(fs.existsSync(path.join(upstream, ".gitkeep")), false);
});

test("不接管被检出为文本的包链接", t => {
  const { links, reject } = workspace(t);
  fs.unlinkSync(links[0]);
  fs.writeFileSync(links[0], "../../hsr-data");
  assert.match(reject(), /core.symlinks/);
  assert.equal(fs.readFileSync(links[0], "utf8"), "../../hsr-data");
});

test("修复 Windows 检出旧版入口时产生的文件型包链接", { skip: process.platform !== "win32" }, t => {
  const { links, upstream, link, checkTarget } = workspace(t);
  fs.unlinkSync(links[0]);
  fs.symlinkSync("../../hsr-data", links[0], "file");
  link();
  checkTarget(upstream);
});

test("提取期间拒绝切换，读取进程结束后释放", t => {
  const { link, command, other } = workspace(t);
  link();
  const reader = command("--import", "./scripts/use-hsr-data.mjs", "-e", `
    const result = require("node:child_process").spawnSync(process.execPath, ["scripts/link-hsr-data.mjs", "--unlink"]);
    console.log(result.stderr.toString());
  `);
  assert.equal(reader.status, 0, reader.stderr);
  assert.match(reader.stdout, /仍在使用/);
  link("--target", other);
});
