import { ResultView } from "@/components/ResultView";
import { diagnose } from "@/lib/diagnose";
import { loadCatalog } from "@/lib/diseases";
import { parseSymptomParams } from "@/lib/params";

export const dynamic = "force-dynamic";

interface ResultPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function ResultPage({ searchParams }: ResultPageProps) {
  const resolved = await searchParams;
  const input = parseSymptomParams(resolved);
  const catalog = loadCatalog();
  const result = diagnose(input, catalog);

  return <ResultView result={result} input={input} />;
}
