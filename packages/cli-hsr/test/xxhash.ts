import fs from "fs";
import JSONBig from "json-bigint";
import TextMap from "../text";
import { discoverHsrTextMapLangs } from "../textmapFiles";

const files = fs.readdirSync("./data/TextMap");
Object.assign(TextMap.textmapPartMap, discoverHsrTextMapLangs(files).textmapPartMap);
await TextMap.loadMap("CHS");

const av = JSONBig.parse(fs.readFileSync("./data/ExcelOutput/AvatarConfig.json", "utf-8"));
const hash = av[0].AvatarName.Hash;
console.log("HSR hash runtime", typeof hash, hash?.constructor?.name, String(hash).slice(0, 24));
// 默认 json-bigint → BigNumber；TextMap 入口 toHash 转为 bigint 再查 Map
const name = TextMap.getText("CHS", hash);
console.log("HSR avatar name", name);
console.log("HSR rank", TextMap.getHashedText("CHS", "AvatarRankName_100101"));
