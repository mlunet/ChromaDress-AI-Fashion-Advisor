import type { InferenceSession } from "onnxruntime-web/wasm";

export const MODEL_SIZE = 320;

let session: Promise<InferenceSession> | undefined;

async function loadOrt() {
  const ort = await import("onnxruntime-web/wasm");
  ort.env.wasm.wasmPaths = "/ort/";
  return ort;
}

export async function runModel(input: Float32Array): Promise<Float32Array> {
  const ort = await loadOrt();
  session ??= ort.InferenceSession.create("/models/u2netp.onnx").catch(
    (error) => {
      session = undefined;
      throw error;
    },
  );
  const model = await session;

  const shape = [1, 3, MODEL_SIZE, MODEL_SIZE];
  const tensor = new ort.Tensor("float32", input, shape);
  const outputs = await model.run({ [model.inputNames[0]]: tensor });

  return outputs[model.outputNames[0]].data as Float32Array;
}
