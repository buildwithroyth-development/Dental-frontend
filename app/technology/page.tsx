import type { Metadata } from "next";
import { CtaBand } from "@/components/shared/CtaBand";
import { PageHero } from "@/components/shared/PageHero";
import { PageMotion } from "@/components/shared/PageMotion";
import { Photo } from "@/components/shared/Photo";
import { SplitWords } from "@/components/shared/SplitWords";
import { TechnologyCards } from "@/components/shared/TechnologyCards";

export const metadata: Metadata = {
  title: "Dental Technology | Dr. Bobby Thomas Dental & Implant Centre, Bengaluru",
  description:
    "Explore the dental technology at Dr. Bobby Thomas Dental & Implant Centre, Bengaluru: dental laser, digital scanning, AI-assisted X-ray, CBCT 3D imaging, Class B autoclave sterilisation, Scano Air screening and the dental operating microscope.",
};

/* The clinic photographs, shown large: the education area is the lead picture. */
const clinic: [image: string, alt: string, caption: string][] = [
  ["clinic/patient-education", "Patient education area with the clinic's name on the wall", "Patient education area"],
  ["clinic/patient-education-room", "Patient education room with two seats", "Patient education room"],
  ["clinic/waiting-scano", "Waiting area with the Scano Air screening kiosk", "Scano Air in our waiting area"],
  ["clinic/reception", "Reception desk at the clinic", "Reception"],
];

export default function TechnologyPage() {
  return (
    <main id="main" className="tech-index">
      <PageHero
        crumb="Technology"
        eyebrow="Technology we use"
        title={<>Technology Behind <span className="em">Your Dental Care.</span></>}
        leads={[
          "Our clinics use modern dental technology to support assessment, treatment planning and selected procedures.",
          "Explore each technology to see how it works and how it may support your care.",
        ]}
      />
      <div className="wrap" style={{ paddingBottom: "var(--section)" }}>
        <TechnologyCards featured />
      </div>

      <section className="clinic-feature" aria-labelledby="cf-h">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow" data-reveal="">Inside our clinic</span>
            <h2 id="cf-h" className="split h2" data-reveal=""><SplitWords>A Calm Space Where Care <span className="em">Is Explained.</span></SplitWords></h2>
            <p className="lead" data-reveal="">Our patient education areas are where your dentist walks you through your images, scans and treatment options before anything begins.</p>
          </div>
          <div className="cf-grid">
            {clinic.map(([image, alt, caption], i) => (
              <figure className={i === 0 ? "cf-item lead-pic" : "cf-item"} data-reveal="" key={image}>
                <Photo name={image} alt={alt} sizes={i === 0 ? "(max-width: 799px) 100vw, 50vw" : "(max-width: 799px) 100vw, 25vw"} />
                <figcaption>{caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
      <PageMotion title="Technology" />
    </main>
  );
}
