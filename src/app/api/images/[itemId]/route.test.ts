import { beforeEach, describe, expect, it, vi } from "vitest";
import { getItem } from "@/features/wardrobe/queries";
import { getImage } from "@/lib/storage";
import { GET } from "./route";

vi.mock("@/features/wardrobe/queries", () => ({ getItem: vi.fn() }));
vi.mock("@/lib/storage", () => ({ getImage: vi.fn() }));

const itemId = "123e4567-e89b-42d3-a456-426614174000";

function requestImage() {
  return GET(new Request("http://localhost"), {
    params: Promise.resolve({ itemId }),
  });
}

describe("GET /api/images/[itemId]", () => {
  beforeEach(() => {
    vi.resetAllMocks();
    vi.mocked(getItem).mockResolvedValue({
      imageKey: "user/item.jpg",
    } as never);
    vi.mocked(getImage).mockResolvedValue({
      body: new ReadableStream(),
      contentType: "image/jpeg",
    });
  });

  it("lets only the browser keep the photo for a year", async () => {
    const response = await requestImage();

    expect(response.headers.get("Cache-Control")).toBe(
      "private, max-age=31536000, immutable",
    );
  });

  it("does not cache a missing item", async () => {
    vi.mocked(getItem).mockResolvedValue(undefined);

    const response = await requestImage();

    expect(response.status).toBe(404);
    expect(response.headers.get("Cache-Control")).toBeNull();
  });
});
