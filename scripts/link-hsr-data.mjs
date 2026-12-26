import fs from "node:fs";
import path from "node:path";
import { currentLinks, entry, lockSwitch, packages, record, required, root, same, stat, verifyLinks } from "./hsr-data.mjs";

const defaultTarget = path.join(root, "extern", "TurnBasedGameData");

function validateTarget(requested) {
  const source = path.resolve(root, requested);
  if ([entry, ...packages].some(link => same(link, source))) {
    throw new Error("不能把数据入口本身作为目标。");
  }
  const target = fs.realpathSync(source);
  if (same(target, entry)) throw new Error("不能把数据入口本身作为目标。");
  const dirs = [...required];
  if (stat(path.join(target, "Stages"))) dirs.push("Stages");
  for (const dir of dirs) {
    const folder = path.join(target, dir);
    if (!fs.statSync(folder, { throwIfNoEntry: false })?.isDirectory()) {
      throw new Error(`数据根缺少目录 ${folder}`);
    }
    fs.accessSync(folder, fs.constants.R_OK);
    const rel = path.relative(entry, fs.realpathSync(folder));
    if (rel !== ".." && !rel.startsWith(".." + path.sep) && !path.isAbsolute(rel)) {
      throw new Error(`目标目录引用了入口本身：${folder}`);
    }
  }
  return { target, dirs };
}

// Windows 可能将检出时尚无目标的 Git symlink 建成文件链接。仅修复已核对过目标的包链接。
function verifyActivated(target) {
  if (process.platform === "win32") {
    for (const link of packages) {
      try {
        fs.statSync(link);
      } catch (err) {
        if (err.code !== "EPERM") throw err;
        const replacement = `${link}.dir-${process.pid}`;
        fs.symlinkSync("../../hsr-data", replacement, "dir");
        try {
          fs.renameSync(replacement, link);
        } catch (error) {
          fs.unlinkSync(replacement);
          throw error;
        }
      }
    }
  }
  verifyLinks(target);
}

function activate({ target, dirs }, previous) {
  for (const link of target ? packages : []) {
    if (!fs.lstatSync(link).isSymbolicLink() || fs.readlinkSync(link).replaceAll("\\", "/") !== "../../hsr-data") {
      throw new Error(`请启用 Git core.symlinks 并重新检出符号链接 ${link}`);
    }
  }
  if (!previous.legacy && previous.target && target && same(previous.target, target)
      && dirs.length === previous.dirs.length && dirs.every(name => previous.dirs.includes(name))) {
    return verifyActivated(target);
  }

  // 预建所有顶层链接。只移动经过核对的链接，不替换 Git 跟踪的目录和占位文件。
  const staging = fs.mkdtempSync(path.join(root, ".hsr-data-"));
  const backup = path.join(staging, "legacy");
  const tempRecord = record + ".tmp";
  const moved = [];
  const installed = [];
  try {
    for (const name of dirs) {
      fs.symlinkSync(path.join(target, name), path.join(staging, name), process.platform === "win32" ? "junction" : "dir");
    }
    if (target) fs.writeFileSync(tempRecord, JSON.stringify({ target, dirs }));
    try {
      if (previous.legacy) {
        fs.renameSync(entry, backup);
        fs.mkdirSync(entry);
        fs.writeFileSync(path.join(entry, ".gitkeep"), "", { flag: "wx" });
      }
      for (const name of previous.dirs) {
        fs.renameSync(path.join(entry, name), path.join(staging, "old-" + name));
        moved.push(name);
      }
      for (const name of dirs) {
        fs.renameSync(path.join(staging, name), path.join(entry, name));
        installed.push(name);
      }
      if (target) {
        verifyActivated(target);
        fs.renameSync(tempRecord, record);
      } else if (stat(record)) {
        fs.unlinkSync(record);
      }
    } catch (err) {
      for (const name of installed) fs.unlinkSync(path.join(entry, name));
      for (const name of moved) fs.renameSync(path.join(staging, "old-" + name), path.join(entry, name));
      if (stat(backup)) {
        if (stat(entry)) {
          fs.rmSync(path.join(entry, ".gitkeep"), { force: true });
          fs.rmdirSync(entry);
        }
        fs.renameSync(backup, entry);
      }
      throw err;
    }
    for (const name of moved) fs.unlinkSync(path.join(staging, "old-" + name));
    if (previous.legacy) fs.unlinkSync(backup);
  } finally {
    for (const name of dirs) {
      const candidate = path.join(staging, name);
      if (stat(candidate)?.isSymbolicLink()) fs.unlinkSync(candidate);
    }
    if (fs.existsSync(tempRecord)) fs.unlinkSync(tempRecord);
    if (!fs.readdirSync(staging).length) fs.rmdirSync(staging);
  }
}

function main(args) {
  const [action, value] = args;
  if (args.length === 1 && action === "--status") {
    const { target: current } = currentLinks();
    if (current) verifyLinks(current);
    console.log(current ? `hsr-data -> ${current}` : "尚未链接，请运行 pnpm data:link");
    return;
  }
  const unlink = args.length === 1 && action === "--unlink";
  if (args.length && !unlink && !(args.length === 2 && action === "--target" && value)) {
    throw new Error("用法：pnpm data:link [--target <目录> | --status | --unlink]");
  }
  lockSwitch();
  const previous = currentLinks();
  if (unlink) {
    activate({ dirs: [] }, previous);
    console.log("hsr-data 已断开，数据目录保留。");
    return;
  }
  const next = validateTarget(value ?? defaultTarget);
  activate(next, previous);
  console.log(`hsr-data -> ${next.target}`);
}

try {
  main(process.argv.slice(2));
} catch (err) {
  console.error(`[data:link] ${err.message}`);
  process.exitCode = 1;
}
