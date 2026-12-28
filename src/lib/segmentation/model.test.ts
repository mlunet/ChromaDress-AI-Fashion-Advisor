import { beforeEach, describe, expect, it, vi } from "vitest";

const create = vi.hoisted(() => vi.fn());

vi.mock("onnxruntime-web/wasm", () => ({
  env: { wasm: {} },
  InferenceSession: { create },
  Tensor: class {},
}));

const session = {
  inputNames: ["input"],
  outputNames: ["output"],
  run: async () => ({ output: { data: new Float32Array(1) } }),
};

async function loadModule() {
  return import("@/lib/segmentation/model");
}

describe("preloadModel", () => {
  beforeEach(() => {
    vi.resetModules();
    create.mockReset();
    create.mockResolvedValue(session);
  });

  it("creates the session before any analysis", async () => {
    const { preloadModel } = await loadModule();

    await preloadModel();

    expect(create).toHaveBeenCalledTimes(1);
  });

  it("shares the session with runModel", async () => {
    const { preloadModel, runModel } = await loadModule();

    await Promise.all([preloadModel(), preloadModel()]);
    await runModel(new Float32Array(3 * 320 * 320));

    expect(create).toHaveBeenCalledTimes(1);
  });

  it("tries again after a failed load", async () => {
    create.mockRejectedValueOnce(new Error("offline"));
    const { preloadModel } = await loadModule();

    await expect(preloadModel()).rejects.toThrow("offline");
    await preloadModel();

    expect(create).toHaveBeenCalledTimes(2);
  });
});
