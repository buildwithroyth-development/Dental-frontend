import type { Metadata } from "next";
import { CtaBand } from "@/components/shared/CtaBand";
import { TreatmentIndex } from "@/components/treatments/TreatmentIndex";
import { TreatmentsHero } from "@/components/treatments/TreatmentsHero";
import { TreatmentsMotion } from "@/components/treatments/TreatmentsMotion";

export const metadata: Metadata = {
  title: "Our Dental Treatments | Dr. Bobby Thomas Dental & Implant Centre, Bengaluru",
  description:
    "From preventive dental check-ups to advanced restorative and cosmetic procedures, we offer a range of dental treatments designed to support your oral health and smile goals.",
};

export default function TreatmentsPage() {
  return (
    <main id="main" className="trs">
      <TreatmentsHero />
      <TreatmentIndex />
      <CtaBand />
      <TreatmentsMotion />
    </main>
  );
}
