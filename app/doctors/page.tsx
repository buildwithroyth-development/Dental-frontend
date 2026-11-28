import type { Metadata } from "next";
import Image from "next/image";
import { CtaBand } from "@/components/shared/CtaBand";
import { PageHero } from "@/components/shared/PageHero";
import { PageMotion } from "@/components/shared/PageMotion";
import { SplitWords } from "@/components/shared/SplitWords";
import { TeamGrid } from "@/components/shared/TeamGrid";
import { images } from "@/lib/images";
import { doctors } from "@/lib/site";

export const metadata: Metadata = {
  title: "Meet Our Doctors | Dr. Bobby Thomas Dental & Implant Centre, Bengaluru",
  description:
    "A great dental experience begins with the right guidance. Our dental team brings together clinical experience and different areas of dental expertise.",
};

export default function DoctorsPage() {
  return (
    <main id="main">
      <PageHero
        crumb="Our doctors"
        eyebrow="THE PEOPLE BEHIND YOUR SMILE"
        title={<>Experienced Hands. <span className="em">Thoughtful Dental Care.</span></>}
        leads={[
          "A great dental experience begins with the right guidance. Our dental team brings together clinical experience and different areas of dental expertise to help patients receive appropriate care for their individual needs.",
          "Get to know our doctors, explore their areas of expertise and discover who can guide you through your dental journey.",
        ]}
      />
      <div className="wrap" style={{ paddingBottom: "var(--section)" }}>
        <div className="section-head" style={{ marginBottom: "1.6rem" }}>
          <h2 className="split h2" data-reveal="">
            <SplitWords>Meet Our Group of <span className="em">Experts</span></SplitWords>
          </h2>
        </div>
        <div className="group-pic">
          <Image
            src={images["doctors-group"]}
            alt={`Group photograph of our doctors: ${doctors.map((d) => d.name).join(", ")}`}
            sizes="(max-width: 1200px) 80vw, 920px"
          />
        </div>
        <h2 className="split h3 group-sub" data-reveal=""><SplitWords>Our Doctors</SplitWords></h2>
        <div aria-label="Our doctors">
          <TeamGrid />
        </div>
      </div>
      <CtaBand />
      <PageMotion />
    </main>
  );
}
