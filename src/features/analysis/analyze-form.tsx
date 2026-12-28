"use client";

import { type ChangeEvent, useState } from "react";
import { analyzeGarment } from "@/features/analysis/analyze-garment";
import type {
  AnalyzedPixels,
  WadaColor,
} from "@/features/analysis/analyze-pixels";
import { ColorPicker } from "@/features/analysis/color-picker";
import { SaveItemForm } from "@/features/wardrobe/save-item-form";
import colors from "@/lib/color/colors.json";
import { getPalettes } from "@/lib/color/combinations";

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

export function AnalyzeForm() {
  const [file, setFile] = useState<File | null>(null);
  const [result, setResult] = useState<AnalyzedPixels | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [pickedColor, setPickedColor] = useState<WadaColor | null>(null);
  const [isLocked, setIsLocked] = useState(false);

  const selectedColor = pickedColor ?? result?.color;
  const palettes = selectedColor ? getPalettes(selectedColor, colors) : [];

  async function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const selected = event.target.files?.[0];

    if (!selected) return;

    event.target.value = "";

    setFile(selected);
    setResult(null);
    setError(null);
    setIsLoading(true);
    setPickedColor(null);
    setIsLocked(false);

    try {
      const analysis = await analyzeGarment(selected);
      setResult(analysis);
    } catch (err: unknown) {
      console.error(err);
      setError("Error during image analysis");
    } finally {
      setIsLoading(false);
    }
  }

  const photoStyle = result ? "button-secondary" : "button-primary";

  return (
    <div>
      <div className="flex flex-wrap gap-3">
        {[
          {
            label: "Take photo",
            capture: "environment" as const,
            style: `${photoStyle} hidden pointer-coarse:inline-flex`,
          },
          {
            label: "Choose from gallery",
            capture: undefined,
            style: "button-secondary",
          },
        ].map(({ label, capture, style }) => (
          <label key={label} className={style}>
            {label}
            <input
              type="file"
              accept="image/*"
              capture={capture}
              onChange={handleChange}
              disabled={isLoading}
              className="sr-only"
            />
          </label>
        ))}
      </div>
      {isLoading && <p>Analyzing image, please wait...</p>}
      {error && <p role="alert">{error}</p>}
      {result && (
        <div className="mt-4 space-y-4">
          <Swatch hex={result.dominantHex} label="Detected Color" />

          {selectedColor && (
            <>
              <Swatch
                hex={selectedColor.hex}
                label={`Wada: ${selectedColor.name}`}
              />

              <ColorPicker
                dominantHex={result.dominantHex}
                selected={selectedColor}
                onSelect={setPickedColor}
                disabled={isLocked}
              />

              {file && (
                <SaveItemForm
                  file={file}
                  detectedHex={result.dominantHex}
                  wadaName={selectedColor.name}
                  onLockChange={setIsLocked}
                />
              )}
            </>
          )}

          <ul className="space-y-3">
            {palettes.map((palette) => (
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
