import { treatmentDetails } from "@/lib/content";
import { treatments } from "@/lib/site";
import { Explorer, type ExplorerItem } from "./Explorer";

/** The treatments beside a 3D mouth. `full` adds each treatment's description and signs, and lets scrolling choose.
    The model illustrates every treatment except Dentofacial Care. */
export function TreatmentExplorer({ full = false }: { full?: boolean }) {
  const items: ExplorerItem[] = treatments
    .filter((t) => t.id !== "dentofacial-care")
    .map(({ id, name, short }) => {
      const list = full ? treatmentDetails[id].sections.find((s) => s.type === "list") : undefined;
      return { id, name, short, signs: list?.type === "list" ? { heading: list.h, items: list.items.slice(0, 6) } : undefined };
    });
  return <Explorer items={items} full={full} />;
}
