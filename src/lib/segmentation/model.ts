import type { InferenceSession } from "onnxruntime-web/wasm";

export const MODEL_SIZE = 320;

let sessionPromise: Promise<InferenceSession> | undefined;

async function loadOrt() {
  const ort = await import("onnxruntime-web/wasm");
  ort.env.wasm.wasmPaths = "/ort/";
  ort.env.wasm.proxy = true;
  return ort;
}

async function getSession(): Promise<InferenceSession> {
  const ort = await loadOrt();

  sessionPromise ??= ort.InferenceSession.create("/models/u2netp.onnx").catch(
    (error) => {
      sessionPromise = undefined;
      throw error;
    },
  );

  return sessionPromise;
}

export async function runModel(input: Float32Array): Promise<Float32Array> {
  const ort = await loadOrt();
  const model = await getSession();

  const shape = [1, 3, MODEL_SIZE, MODEL_SIZE];
  const tensor = new ort.Tensor("float32", input, shape);
  const outputs = await model.run({ [model.inputNames[0]]: tensor });

  return outputs[model.outputNames[0]].data as Float32Array;
}

export async function preloadModel(): Promise<void> {
  await getSession();
}
