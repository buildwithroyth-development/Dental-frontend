import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/shared/PageHero";
import { PageMotion } from "@/components/shared/PageMotion";
import { SplitWords } from "@/components/shared/SplitWords";

export const metadata: Metadata = {
  title: "Dental Clinic Careers in Bengaluru | Join Our Team",
  description:
    "Explore career opportunities at Dr. Bobby Thomas Dental & Implant Centre in Bengaluru. Enquire about clinical and non-clinical positions.",
};

/* Openings still to be confirmed by the clinic before launch. */
const roles: [id: string, title: string][] = [
  ["associate-dentist", "Associate Dentist"],
  ["implantologist", "Implantologist"],
  ["orthodontist", "Orthodontist"],
  ["dental-assistant", "Dental Assistant"],
  ["front-desk", "Front Desk & Patient Coordinator"],
  ["hygienist", "Dental Hygienist"],
];

export default function CareersPage() {
  return (
    <main id="main">
      <PageHero
        crumb="Careers"
        eyebrow="Careers"
        title={<>Build Brighter Smiles <span className="em">With Our Team.</span></>}
        leads={[
          "We believe that great patient care starts with a dedicated and supportive team.",
          "At Dr. Bobby Thomas Dental & Implant Centre, we welcome professionals who are passionate about dentistry, patient care and continuous learning.",
          "If you are interested in growing your career in a dental environment that values teamwork, learning and patient-focused service, we would love to hear from you.",
        ]}
      />
      <div className="wrap" style={{ paddingBottom: "var(--section)" }}>
        <section className="row">
          <div className="side">
            <span className="eyebrow">Roles at the clinic</span>
            <h2 className="split" data-reveal=""><SplitWords>Clinical and non-clinical positions</SplitWords></h2>
          </div>
          <div className="content jobs">
            {roles.map(([id, title]) => (
              <Link className="job" href={`/contact?role=${id}`} data-reveal="" key={id}>
                <h3>{title}</h3>
                <span className="go">Enquire <span aria-hidden="true">→</span></span>
              </Link>
            ))}
          </div>
        </section>
      </div>
      <PageMotion title="Careers" />
    </main>
  );
}
