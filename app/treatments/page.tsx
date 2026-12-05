import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/shared/CtaBand";
import { PageHero } from "@/components/shared/PageHero";
import { PageMotion } from "@/components/shared/PageMotion";
import { SplitWords } from "@/components/shared/SplitWords";
import { TreatmentExplorer } from "@/components/treatments/TreatmentExplorer";

export const metadata: Metadata = {
  title: "Dental Treatments in Bengaluru | Dr. Bobby Thomas Dental",
  description:
    "From preventive dental check-ups to advanced restorative and cosmetic procedures, we offer a range of dental treatments designed to support your oral health and smile goals.",
};

export default function TreatmentsPage() {
  return (
    <main id="main">
      <PageHero
        crumb="Treatments"
        eyebrow="WHAT WE OFFER"
        title={<>Comprehensive Dental Care for <span className="em">Every Smile.</span></>}
        leads={[
          "From preventive dental check-ups to advanced restorative and cosmetic procedures, we offer a range of dental treatments designed to support your oral health and smile goals.",
          "Our team focuses on understanding your dental condition and explaining suitable treatment options so you can make informed decisions about your care.",
        ]}
      />
      <section className="section alt" aria-labelledby="ex-h">
        <div className="wrap">
          <div className="section-head">
            <div>
              <span className="eyebrow" data-reveal="">Explore in 3D</span>
              <h2 id="ex-h" className="split h2" data-reveal=""><SplitWords>Choose a Treatment. <span className="em">See It in the Mouth.</span></SplitWords></h2>
            </div>
          </div>
          <TreatmentExplorer full />
          <p className="explorer-links">
            <Link className="link" href="/treatments/dentofacial-care">Dentofacial Care →</Link>
          </p>
        </div>
      </section>
      <CtaBand />
      <PageMotion title="Treatments" />
    </main>
  );
}
