import type { Metadata } from "next";
import { ClinicCards } from "@/components/shared/ClinicCards";
import { CtaBand } from "@/components/shared/CtaBand";
import { PageHero } from "@/components/shared/PageHero";
import { PageMotion } from "@/components/shared/PageMotion";

export const metadata: Metadata = {
  title: "Clinic Locations in Bengaluru | Dr. Bobby Thomas Dental",
  description:
    "Visit Dr. Bobby Thomas Dental & Implant Centre for personalised consultations and comprehensive dental care in Bengaluru, at EGL Domlur and Magrath Road.",
};

export default function ClinicsPage() {
  return (
    <main id="main">
      <PageHero
        crumb="Clinic locations"
        eyebrow="WE LOOK FORWARD TO WELCOMING YOU"
        title={<>Find Your <span className="em">Way to Us.</span></>}
        leads={[
          "Visit Dr. Bobby Thomas Dental & Implant Centre for personalised consultations and comprehensive dental care in Bengaluru.",
          "Our clinic locations make it convenient for patients from nearby areas to access dental consultations and treatment.",
        ]}
      />
      <div className="wrap" style={{ paddingBottom: "var(--section)" }}>
        <div aria-label="Our clinics">
          <ClinicCards listing />
        </div>
      </div>
      <CtaBand />
      <PageMotion title="Our Clinics" />
    </main>
  );
}
