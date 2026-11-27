import { DiagnoseWizard } from "@/components/DiagnoseWizard";
import { loadAllPlants } from "@/lib/diseases";
import { parseSymptomParams } from "@/lib/params";

export const dynamic = "force-dynamic";

interface DiagnosePageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function DiagnosePage({ searchParams }: DiagnosePageProps) {
  const resolved = await searchParams;
  const plants = loadAllPlants();
  const initialInput = parseSymptomParams(resolved);

  return <DiagnoseWizard plants={plants} initialInput={initialInput} />;
}
