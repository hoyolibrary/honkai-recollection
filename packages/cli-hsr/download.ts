/**
 * 仅在不想拉取完整 TurnBasedGameData 子仓库时，才手动使用本脚本。
 * 在 packages/cli-hsr 目录执行：pnpm exec tsx ./download.ts。
 * 仅下载 ExcelOutput 和 TextMap，不包含 Config、Story 等完整数据。
 * 完整数据应从仓库根目录通过 git submodule update --init extern/TurnBasedGameData 准备。
 * 下载到独立目录 ./dist/download，不通过共享数据入口写入。
 */
import { pullGameData } from "hoyo-cli-common";

async function main() {
  try {
    await pullGameData({
      repo: "DimbreathBot/TurnBasedGameData",
      baseDir: "./dist/download",
      dirs: ["ExcelOutput", "TextMap"],
    });
  } catch (err) {
    console.error("拉取失败:", err);
    process.exitCode = 1;
  }
}

main();
