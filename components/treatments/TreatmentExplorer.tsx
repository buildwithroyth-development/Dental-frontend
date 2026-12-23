import { treatmentDetails } from "@/lib/content";
import type { Section } from "@/lib/content";
import { treatments } from "@/lib/site";
import { Explorer, type ExplorerItem } from "./Explorer";

/* the first list on a treatment page (signs, reasons) is shown beside its model, whether it stands alone or sits in a mixed section */
function firstList(sections: Section[]): { h: string; items: string[] } | undefined {
  for (const s of sections) {
    if (s.type === "list") return s;
    if (s.type === "mixed") {
      const inner = s.blocks.find((b) => b.type === "list");
      if (inner?.type === "list") return { h: s.h || inner.h, items: inner.items };
    }
  }
}

/** The treatments beside a 3D mouth. `full` adds each treatment's description and signs, and lets scrolling choose. */
export function TreatmentExplorer({ full = false }: { full?: boolean }) {
  const items: ExplorerItem[] = treatments.map(({ id, name, short }) => {
    const list = full ? firstList(treatmentDetails[id].sections) : undefined;
    return { id, name, short, signs: list ? { heading: list.h, items: list.items.slice(0, 6) } : undefined };
  });
  return <Explorer items={items} full={full} />;
}
