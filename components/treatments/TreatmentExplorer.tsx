import { treatmentDetails } from "@/lib/content";
import { treatments } from "@/lib/site";
import { Explorer, type ExplorerItem } from "./Explorer";

/* The 3D mouth has a view for these treatments only; the others have their own pages (see TreatmentList). */
export const modelled = new Set(["general-dentistry", "teeth-cleaning", "gum-periodontal", "root-canal", "dental-implants", "cosmetic-dentistry", "crowns-bridges", "orthodontics", "pediatric-dentistry", "tmj-facial-pain"]);

/** The treatments beside a 3D mouth. `full` adds each treatment's description and signs, and lets scrolling choose.
    The model illustrates the first ten treatments. */
export function TreatmentExplorer({ full = false }: { full?: boolean }) {
  const items: ExplorerItem[] = treatments
    .filter((t) => modelled.has(t.id))
    .map(({ id, name, short }) => {
      const list = full ? treatmentDetails[id].sections.find((s) => s.type === "list") : undefined;
      return { id, name, short, signs: list?.type === "list" ? { heading: list.h, items: list.items.slice(0, 6) } : undefined };
    });
  return <Explorer items={items} full={full} />;
}
