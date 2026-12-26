"use client";

import { type ChangeEvent, useState } from "react";
import { analyzeGarment } from "@/features/analysis/analyze-garment";
import type { AnalyzedPixels } from "@/features/analysis/analyze-pixels";

function Swatch({ hex, label }: { hex: string; label: string }) {
  return (
    <div className="flex items-center gap-2">
      <span
        className="size-8 rounded border"
        style={{ backgroundColor: hex }}
      ></span>
      <span>{label}</span>
    </div>
  );
}

export default function AnalyzeForm() {
  const [result, setResult] = useState<AnalyzedPixels | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  async function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    if (!file) return;

    setResult(null);
    setError(null);
    setIsLoading(true);

    try {
      const analysis = await analyzeGarment(file);
      setResult(analysis);
    } catch (err: unknown) {
      console.error(err);
      setError("Error during image analysis");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div>
      <input
        type="file"
        accept="image/*"
        onChange={handleChange}
        disabled={isLoading}
      />
      {isLoading && <p>Analyzing image, please wait...</p>}
      {error && <p role="alert">{error}</p>}
      {result && (
        <div className="mt-4 space-y-4">
          <Swatch hex={result.dominantHex} label="Detected Color" />
          <Swatch hex={result.color.hex} label={`Wada: ${result.color.name}`} />

          <ul className="space-y-3">
            {result.palettes.map((palette) => (
              <li key={palette.id} className="flex flex-wrap gap-4">
                {palette.colors.map((color) => (
                  <Swatch key={color.name} hex={color.hex} label={color.name} />
                ))}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
