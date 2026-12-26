import { copyFile, mkdir } from "node:fs/promises";

const source = "node_modules/onnxruntime-web/dist";
const target = "public/ort";

await mkdir(target, { recursive: true });

for (const name of [
  "ort-wasm-simd-threaded.mjs",
  "ort-wasm-simd-threaded.wasm",
]) {
  await copyFile(`${source}/${name}`, `${target}/${name}`);
}
