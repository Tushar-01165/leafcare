import { Suspense } from "react";
import { DiagnosisWizard } from "@/components/diagnosis-wizard";

export default function DiagnosePage() {
  return (
    <Suspense fallback={<div className="wrap py-16 text-sm text-ink/60">Loading…</div>}>
      <DiagnosisWizard />
    </Suspense>
  );
}
