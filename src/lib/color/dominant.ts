import { converter, formatHex } from "culori";
import { kmeans } from "ml-kmeans";

const toLab = converter("lab65");

export function getDominantColor(pixels: Uint8ClampedArray, k = 3): string {
  const visibleLabPixels: number[][] = [];

  for (let i = 0; i < pixels.length; i += 4) {
    const alpha = pixels[i + 3];

    if (alpha < 128) continue;

    const labPixel = toLab({
      mode: "rgb",
      r: pixels[i] / 255,
      g: pixels[i + 1] / 255,
      b: pixels[i + 2] / 255,
    });

    visibleLabPixels.push([labPixel.l, labPixel.a, labPixel.b]);
  }

  if (visibleLabPixels.length === 0) {
    throw new Error("No visible pixels found");
  }

  const result = kmeans(
    visibleLabPixels,
    Math.min(k, visibleLabPixels.length),
    { seed: 42 },
  );
  const counts = new Map<number, number>();

  for (const cluster of result.clusters) {
    counts.set(cluster, (counts.get(cluster) ?? 0) + 1);
  }

  const largestCluster = [...counts.entries()].reduce((max, current) =>
    current[1] > max[1] ? current : max,
  );

  const centroid = result.centroids[largestCluster[0]];
  const hexCentroid = formatHex({
    mode: "lab65",
    l: centroid[0],
    a: centroid[1],
    b: centroid[2],
  });

  return hexCentroid;
}
