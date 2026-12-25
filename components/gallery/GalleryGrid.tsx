"use client";

import { useEffect, useRef, useState } from "react";
import { Photo } from "@/components/shared/Photo";

/* Categories from the content document that have no photographs sorted into them yet:
   Full Smile Makeover, Teeth Whitening, Dental Implants, Smile Redesign, Crowns & Bridges,
   Full-Mouth Rehabilitation. Add them here when photographs arrive. */
type Category = "all" | "ortho" | "cosmetic";

const cases: [image: string, category: Category, alt: string][] = [
  ["gallery/cosmetic-01", "cosmetic", "Before and after veneer smile makeover, close-up of teeth"],
  ["ba-1", "cosmetic", "Before and after smile transformation, close-up of teeth"],
  ["gallery/ortho-08", "ortho", "Before and after orthodontic treatment, patient portrait"],
  ["gallery/ortho-05", "ortho", "Before and after orthodontic treatment, patient portrait"],
  ["gallery/ortho-06", "ortho", "Before and after orthodontic treatment with braces, patient portrait"],
  ["gallery/ortho-07", "ortho", "Before and after orthodontic treatment, young patient portrait"],
  ["gallery/ortho-10", "ortho", "Before and after orthodontic treatment, patient portrait"],
  ["gallery/ortho-01", "ortho", "Before and after orthodontic treatment, front view of teeth"],
  ["gallery/ortho-02", "ortho", "Before and after closing gaps between teeth with orthodontic treatment"],
  ["gallery/ortho-03", "ortho", "Before and after orthodontic treatment, side view of teeth"],
  ["gallery/ortho-04", "ortho", "Before and after correcting a crossbite, front view of teeth"],
  ["gallery/ortho-09", "ortho", "Before and after 15 months of orthodontic treatment"],
  ["gallery/ortho-11", "ortho", "Before and after orthodontic treatment, side view of teeth"],
  ["ba-2", "cosmetic", "Before and after smile improvement, patient portrait"],
  ["ba-3", "cosmetic", "Before and after smile enhancement, patient portrait"],
];

const filters: [Category, string][] = [
  ["all", "All"],
  ["ortho", "Orthodontic Treatment"],
  ["cosmetic", "Cosmetic Dentistry"],
];

const count = (f: Category) => (f === "all" ? cases.length : cases.filter((c) => c[1] === f).length);

export function GalleryGrid() {
  const [filter, setFilter] = useState<Category>("all");
  const grid = useRef<HTMLDivElement>(null);
  const changed = useRef(false);

  /* after a filter change, photographs not yet scrolled into view appear at once */
  useEffect(() => {
    if (changed.current) grid.current!.querySelectorAll(".result").forEach((r) => r.classList.add("in"));
  }, [filter]);

  return (
    <>
      <div className="gallery-cats" role="group" aria-label="Filter the gallery">
        {filters.map(([id, label]) => (
          <button
            type="button"
            className="chip"
            aria-pressed={filter === id}
            onClick={() => {
              changed.current = true;
              setFilter(id);
            }}
            key={id}
          >
            {label} <small>{count(id)}</small>
          </button>
        ))}
      </div>
      <div className="results gallery-grid" ref={grid}>
        {cases.map(([image, category, alt]) => (
          <figure className="result" data-reveal="" hidden={filter !== "all" && category !== filter} key={image}>
            <Photo name={image} alt={alt} sizes="(max-width: 699px) 100vw, 33vw" />
          </figure>
        ))}
      </div>
    </>
  );
}
