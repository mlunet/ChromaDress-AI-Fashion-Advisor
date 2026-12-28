import { AnalyzeForm } from "@/features/analysis/analyze-form";
import { SectionTransition } from "@/features/navigation/section-transition";

export default function AnalyzePage() {
  return (
    <SectionTransition>
      <main>
        <AnalyzeForm />
      </main>
    </SectionTransition>
  );
}
