import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

export const root = fileURLToPath(new URL("../", import.meta.url));
export const entry = path.join(root, "hsr-data");
export const packages = ["cli-hsr", "scenario-parser"].map(name => path.join(root, "packages", name, "data"));

// 每个 Git worktree 独立保存链接归属和运行状态。
const gitDir = execFileSync("git", ["rev-parse", "--absolute-git-dir"], { cwd: root, encoding: "utf8" }).trim();
export const state = path.join(gitDir, "hsr-data");
fs.mkdirSync(state, { recursive: true });

const switching = path.join(state, "switch.lock");
export const record = path.join(state, "target.json");
export const required = ["ExcelOutput", "TextMap", "Config", "Story"];
export const folders = [...required, "Stages"];
export const same = (a, b) => path.relative(a, b) === "";
export const stat = file => fs.lstatSync(file, { throwIfNoEntry: false });

// 只操作写入管理记录且目标一致的链接，保留占位文件和目录中的其他本机内容。
export function currentLinks() {
  const info = stat(entry);
  const saved = fs.existsSync(record) ? JSON.parse(fs.readFileSync(record, "utf8")) : undefined;
  const refuse = file => { throw new Error(`${file} 不受脚本管理或与上次记录不一致，已保留原内容。`); };
  if (info?.isSymbolicLink()) {
    // 旧版直接将 hsr-data 链接到数据根，记录为一个绝对路径字符串。
    if (typeof saved !== "string" || !same(path.resolve(root, fs.readlinkSync(entry)), saved)) refuse(entry);
    return { target: saved, dirs: [], legacy: true };
  }
  if (!info?.isDirectory() || !stat(path.join(entry, ".gitkeep"))?.isFile()) refuse(entry);
  const dirs = folders.filter(name => stat(path.join(entry, name)));
  for (const name of dirs) {
    const link = path.join(entry, name);
    if (!saved?.dirs?.includes(name) || !stat(link).isSymbolicLink()
        || !same(path.resolve(entry, fs.readlinkSync(link)), path.join(saved.target, name))) refuse(link);
  }
  return { target: dirs.length ? saved.target : undefined, dirs, legacy: false };
}

export function verifyLinks(target) {
  for (const link of packages) {
    if (!same(fs.realpathSync(link), fs.realpathSync(entry))) throw new Error(`数据链接指向错误：${link}`);
    for (const name of required) {
      const actual = fs.realpathSync(path.join(link, name));
      if (!same(actual, fs.realpathSync(path.join(target, name)))) throw new Error(`数据链接指向错误：${link}/${name}`);
    }
    fs.accessSync(path.join(link, "ExcelOutput", "MainMission.json"), fs.constants.R_OK);
  }
}

export function lockSwitch() {
  try {
    fs.writeFileSync(switching, String(process.pid), { flag: "wx" });
  } catch (err) {
    if (err.code !== "EEXIST") throw err;
    throw new Error(`已有切换操作，请检查 ${switching}`);
  }
  process.once("exit", () => fs.unlinkSync(switching));
  for (const file of fs.readdirSync(state)) {
    if (!/^reader-\d+$/.test(file)) continue;
    const pid = Number(file.slice(7));
    try {
      process.kill(pid, 0);
    } catch (err) {
      if (err.code === "ESRCH") {
        fs.rmSync(path.join(state, file), { force: true });
        continue;
      }
      throw err;
    }
    throw new Error(`HSR 数据仍在使用中（PID ${pid}），请等待提取结束。`);
  }
}

export function lockReader() {
  // 先登记再检查切换锁。与切换进程相遇时至少一方会停止，多个读取进程可以并行。
  const reader = path.join(state, `reader-${process.pid}`);
  fs.writeFileSync(reader, "");
  process.once("exit", () => fs.unlinkSync(reader));
  if (fs.existsSync(switching)) throw new Error("正在切换 HSR 数据，请稍后再试。");
  const { target } = currentLinks();
  if (!target) throw new Error("请先在仓库根目录运行 pnpm data:link 初始化 HSR 数据。");
  verifyLinks(target);
}
