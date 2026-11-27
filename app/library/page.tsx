import { LibraryView } from "@/components/LibraryView";
import { loadCatalog } from "@/lib/diseases";

export const dynamic = "force-dynamic";

interface LibraryPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function LibraryPage({ searchParams }: LibraryPageProps) {
  const resolved = await searchParams;
  const plantParam = Array.isArray(resolved.plant)
    ? resolved.plant[0]
    : resolved.plant;
  const catalog = loadCatalog();

  return <LibraryView catalog={catalog} initialPlantId={plantParam} />;
}
