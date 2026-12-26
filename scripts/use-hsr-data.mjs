import { isMainThread } from "node:worker_threads";
import { lockReader } from "./hsr-data.mjs";

if (isMainThread) lockReader();
