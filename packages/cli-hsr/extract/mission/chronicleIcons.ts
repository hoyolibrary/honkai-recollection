import fs from "node:fs/promises";
import path from "node:path";
import { getUrl, normalizeAssetPath } from "../../url";

export interface ChronicleNode {
  ID: number;
  World?: number;
  PosX?: number;
  PosY?: number;
  BelongingLine?: number;
  LastMission?: number;
  FinishMission?: number;
  ConnectionList: { ID: number }[];
  SubGraphPath?: string;
  NodeType?: string;
  NodeNameParam?: number;
  ImagePath?: string;
  ImagePathFemale?: string;
}

const mainFile = "ChronicleMainGraph.json";
const subFile = /^ChronicleSubGraph_\d+\.json$/;

async function readGraph(file: string): Promise<{ NodeList: ChronicleNode[]; StartNodeID: number }> {
  try {
    const graph = JSON.parse(await fs.readFile(file, "utf8"));
    if (!Array.isArray(graph?.NodeList) || !graph.NodeList.length) throw new Error("缺少有效的 NodeList");
    return graph;
  } catch (error) {
    throw new Error(`编年史配置读取失败：${file}`, { cause: error });
  }
}

function imagePath(value?: string) {
  if (!value) return "";
  if (!/^SpriteOutput\/Chronicle\/[\w.-]+\.png$/i.test(value)) {
    throw new Error(`编年史图片路径无效：${value}`);
  }
  return normalizeAssetPath(value);
}

export function taskIcon(node: ChronicleNode) {
  const male = imagePath(node.ImagePath);
  const female = imagePath(node.ImagePathFemale);
  if (!male || !female || male === female) return getUrl(male || female);

  // 现有消费端仅替换一个字符。保留原始大小写和分隔符，不根据任务号拼文件名。
  const maleSuffix = /m(?=\.png$)/i;
  const m = male.match(maleSuffix)?.[0];
  const f = female.match(/f(?=\.png$)/i)?.[0];
  if (m && f && male.replace(maleSuffix, f) === female) {
    return getUrl(male.replace(maleSuffix, `{F#${f}}{M#${m}}`));
  }
  console.warn(`[MainMissionExtractor] 任务 ${node.NodeNameParam} 的图片无法合并性别占位符，保留 ImagePath`);
  return getUrl(male);
}

/** 整批选源。只有正式主图和子图全部缺失时才允许查询桶，空图片与残缺配置都不触发回退。 */
export async function loadMissionIcons(dataRoot: string, fallback: () => Promise<Map<number, string | undefined>>) {
  return (await loadChronicleAssets(dataRoot, fallback)).icons;
}

export async function loadChronicleAssets(dataRoot: string, fallback: () => Promise<Map<number, string | undefined>>) {
  const config = await readChronicle(dataRoot);
  if (!config) return { config, icons: await fallback() };
  const icons = new Map<number, string | undefined>();
  for (const [file, graph] of config.subgraphs) {
    for (const node of graph.NodeList) {
      if (node.NodeType !== "MissionMain" && node.NodeType !== "MissionSide") continue;
      if (!node.ImagePath && !node.ImagePathFemale) continue;
      const id = node.NodeNameParam;
      if (!id || !Number.isSafeInteger(id) || id < 0) throw new Error(`${file} 的任务插图缺少有效 NodeNameParam`);
      const icon = taskIcon(node);
      if (icons.has(id) && icons.get(id) !== icon) throw new Error(`${file} 的任务 ${id} 存在冲突的编年史图片`);
      icons.set(id, icon);
    }
  }
  console.log(`[MainMissionExtractor] 编年史配置：${config.subgraphs.size} 个子图，${icons.size} 个任务图标`);
  return { config, icons };
}

export async function readChronicle(dataRoot: string) {
  const directory = path.join(dataRoot, "Config", "Chronicle");
  let names: string[];
  try {
    names = await fs.readdir(directory);
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
    names = [];
  }
  if (!names.includes(mainFile)) {
    if (names.some(name => subFile.test(name))) throw new Error(`编年史存在子图但缺少 ${mainFile}`);
    return undefined;
  }

  // 主图的 ImagePath 是章节封面，只跟随其显式引用的子图。
  const chapters = (await readGraph(path.join(directory, mainFile))).NodeList;
  const files = new Set<string>();
  for (const { SubGraphPath: reference } of chapters) {
    if (!reference) continue;
    const file = path.posix.basename(reference);
    if (!subFile.test(file) || reference !== `Config/Chronicle/${file}`) {
      throw new Error(`编年史子图路径无效：${reference}`);
    }
    files.add(reference);
  }
  if (!files.size) throw new Error(`${mainFile} 未引用任何任务子图`);

  const subgraphs = new Map<string, Awaited<ReturnType<typeof readGraph>>>();
  for (const file of files) subgraphs.set(file, await readGraph(path.join(dataRoot, file)));
  return { chapters, subgraphs };
}
