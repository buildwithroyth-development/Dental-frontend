import type { Metadata } from "next";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { CtaBand } from "@/components/shared/CtaBand";
import { PageHero } from "@/components/shared/PageHero";
import { PageMotion } from "@/components/shared/PageMotion";

export const metadata: Metadata = {
  title: "Smile Gallery | Dr. Bobby Thomas Dental, Bengaluru",
  description:
    "Every smile is unique, and every dental treatment journey is different. Explore selected dental cases and smile transformations from our clinic.",
};

export default function GalleryPage() {
  return (
    <main id="main">
      <PageHero
        crumb="Smile gallery"
        eyebrow="REAL SMILES, REAL STORIES"
        title={<>A Closer Look at <span className="em">Smile Transformations.</span></>}
        leads={[
          "Every smile is unique, and every dental treatment journey is different. Explore selected dental cases and smile transformations from our clinic.",
          "From smile enhancement and teeth alignment to dental implants and full-mouth rehabilitation, discover examples of dental care focused on improving oral health and smile appearance.",
        ]}
      />
      <div className="wrap" style={{ paddingBottom: "var(--section)" }}>
        <GalleryGrid />
      </div>
      <CtaBand />
      <PageMotion title="Smile Gallery" />
    </main>
  );
}
