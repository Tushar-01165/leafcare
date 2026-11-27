import { Suspense } from "react";
import { ResultView } from "@/components/result-view";

export default function ResultPage() {
  return (
    <Suspense fallback={<div className="wrap py-16 text-sm text-ink/60">Loading…</div>}>
      <ResultView />
    </Suspense>
  );
}
