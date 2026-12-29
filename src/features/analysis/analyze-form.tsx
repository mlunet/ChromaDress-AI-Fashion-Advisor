"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { type ChangeEvent, useEffect, useState } from "react";
import { AnalysisResult } from "@/features/analysis/analysis-result";
import {
  analyzeGarment,
  preloadAnalyzer,
} from "@/features/analysis/analyze-garment";
import type { AnalyzedPixels } from "@/features/analysis/analyze-pixels";
import { createRunTracker } from "@/features/analysis/run-tracker";
import {
  HeaderButton,
  PhotoButtons,
  ScreenFooter,
  ScreenHeader,
  StepBar,
} from "@/features/analysis/screen-parts";
import { SaveItemForm } from "@/features/wardrobe/save-item-form";
import type { GarmentColor } from "@/lib/color/palette";

/* Fills the space above the bottom bar, so that footers sit at the bottom. */
const SCREEN =
  "mx-auto flex min-h-[calc(100dvh-var(--bottom-bar-height))] w-full max-w-md flex-col px-4";

export function AnalyzeForm() {
  const router = useRouter();

  const [file, setFile] = useState<File | null>(null);
  const [result, setResult] = useState<AnalyzedPixels | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [pickedColor, setPickedColor] = useState<GarmentColor | null>(null);
  const [isChoosingCategory, setIsChoosingCategory] = useState(false);
  const [isLocked, setIsLocked] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [tracker] = useState(createRunTracker);
  const [category, setCategory] = useState<string | null>(null);
  const [name, setName] = useState("");

  useEffect(() => {
    preloadAnalyzer().catch(console.error);
  }, []);

  useEffect(() => {
    if (!file) {
      setPreviewUrl(null);
      return;
    }

    const url = URL.createObjectURL(file);
    setPreviewUrl(url);

    return () => {
      URL.revokeObjectURL(url);
    };
  }, [file]);

  async function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const selected = event.target.files?.[0];

    if (!selected) return;

    event.target.value = "";

    handleDiscard();

    const isCurrent = tracker.start();

    setFile(selected);
    setIsLoading(true);

    try {
      const analysis = await analyzeGarment(selected);

      if (!isCurrent()) return;

      setResult(analysis);
    } catch (err: unknown) {
      if (!isCurrent()) return;

      console.error(err);
      setError("Error during image analysis");
    } finally {
      if (isCurrent()) {
        setIsLoading(false);
      }
    }
  }

  // Used by both "Cancel" and "Discard".
  function handleDiscard() {
    tracker.cancel();

    setFile(null);
    setResult(null);
    setError(null);
    setIsLoading(false);
    setPickedColor(null);
    setIsChoosingCategory(false);
    setIsLocked(false);
    setCategory(null);
    setName("");
  }

  function handleSaved(itemId: string) {
    handleDiscard();
    router.push(`/wardrobe/${itemId}`);
  }

  function showStep(choosingCategory: boolean) {
    setIsChoosingCategory(choosingCategory);
    window.scrollTo(0, 0);
  }

  if (!file) {
    return (
      <div className={SCREEN}>
        <ScreenHeader title="New garment" />

        <div className="mb-4 flex flex-1 flex-col items-center justify-center gap-3 rounded-3xl bg-surface px-8 text-center">
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="size-12"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M5 7h1a2 2 0 0 0 2-2 1 1 0 0 1 1-1h6a1 1 0 0 1 1 1 2 2 0 0 0 2 2h1a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2M9 13a3 3 0 1 0 6 0 3 3 0 1 0-6 0" />
          </svg>
          <h2 className="mt-2 text-[1.1875rem] font-extrabold">
            Photograph one garment
          </h2>
          <p className="text-sm text-muted">
            Lay it flat or hang it, in good light.
          </p>
        </div>

        <div className="flex flex-col gap-2 pb-4">
          <PhotoButtons onChange={handleChange} />
        </div>
      </div>
    );
  }

  const photo = previewUrl && (
    <Image
      src={previewUrl}
      alt="Selected garment"
      width={400}
      height={280}
      unoptimized
      className="h-70 w-full rounded-3xl object-cover"
    />
  );

  if (isLoading) {
    return (
      <div className={SCREEN}>
        <ScreenHeader
          title="New garment"
          action={
            <HeaderButton icon="close" label="Cancel" onClick={handleDiscard} />
          }
        />
        <div className="relative">
          {photo}
          <output className="absolute inset-0 flex items-end justify-center p-4">
            <span className="absolute inset-0 rounded-3xl bg-white/30 motion-safe:animate-pulse" />
            <span className="relative rounded-full bg-black/70 px-4 py-2 text-sm text-white">
              Finding your color…
            </span>
          </output>
        </div>
        <div className="mt-3 h-16 rounded-[1.25rem] bg-surface motion-safe:animate-pulse" />
        <div className="mt-3 h-3 w-56 rounded-full bg-surface" />
      </div>
    );
  }

  const discardButton = (
    <HeaderButton icon="close" label="Discard" onClick={handleDiscard} />
  );

  if (error || !result) {
    return (
      <div className={SCREEN}>
        <ScreenHeader title="New garment" action={discardButton} />
        {photo}
        <div role="alert" className="py-4">
          <h2 className="mb-2 text-[1.1875rem] font-extrabold">
            We couldn't read this photo
          </h2>
          <p className="text-sm text-muted">
            Try again with the whole garment in view and a plain background.
          </p>
        </div>
        <ScreenFooter>
          <PhotoButtons onChange={handleChange} />
        </ScreenFooter>
      </div>
    );
  }

  const selectedColor = pickedColor ?? result.color;

  if (isChoosingCategory) {
    return (
      <div className={SCREEN}>
        <ScreenHeader
          title="What is it?"
          action={
            <HeaderButton
              icon="back"
              label="Back"
              onClick={() => showStep(false)}
              disabled={isLocked}
            />
          }
        />
        <StepBar step={2} />
        <div className="flex flex-1 animate-slide-in flex-col">
          <div className="mb-4 flex items-center gap-3 rounded-[1.25rem] bg-surface p-2">
            {previewUrl && (
              <Image
                src={previewUrl}
                alt=""
                width={72}
                height={72}
                unoptimized
                className="size-18 rounded-[0.875rem] object-cover"
              />
            )}
            <div className="min-w-0">
              <p className="text-xs text-muted">Color</p>
              <p className="flex items-center gap-1.5 text-sm font-extrabold">
                <span
                  aria-hidden="true"
                  className="size-3 shrink-0 rounded-full border border-foreground/15"
                  style={{ backgroundColor: selectedColor.hex }}
                />
                {selectedColor.name}
              </p>
            </div>
          </div>
          <SaveItemForm
            file={file}
            detectedHex={result.dominantHex}
            colorName={selectedColor.name}
            category={category}
            onCategoryChange={setCategory}
            name={name}
            onNameChange={setName}
            onLockChange={setIsLocked}
            onSaved={handleSaved}
          />
        </div>
      </div>
    );
  }

  return (
    <div className={SCREEN}>
      <ScreenHeader title={selectedColor.name} action={discardButton} />
      <StepBar step={1} />
      <div className="mb-3">{photo}</div>
      <AnalysisResult
        dominantHex={result.dominantHex}
        selected={selectedColor}
        onSelect={setPickedColor}
      />
      <ScreenFooter>
        <button
          type="button"
          onClick={() => showStep(true)}
          className="button-primary gap-2"
        >
          Next
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="size-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </button>
      </ScreenFooter>
    </div>
  );
}
