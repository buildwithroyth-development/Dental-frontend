import Link from "next/link";
import { Photo } from "@/components/shared/Photo";
import { SplitWords } from "@/components/shared/SplitWords";

/* Six photographs of the clinic, each on a card of the same size. */
const photos: [image: string, alt: string, caption: string][] = [
  ["clinic/patient-education", "Patient education area with the clinic's name on the wall", "Patient education area"],
  ["clinic/waiting-area", "Waiting area with the Scano Air kiosk and the reception beyond", "Waiting area"],
  ["clinic/treatment-room", "A treatment room at the clinic", "Treatment room"],
  ["clinic/patient-education-room", "Patient education room with two seats", "Patient education room"],
  ["clinic/lounge", "Patient lounge with a table and chairs", "Patient lounge"],
  ["clinic/dentist-at-work-1", "A dentist treating a patient with magnifying loupes", "Care in progress"],
];

/** Large clinic photographs on the landing page. */
export function ClinicShowcase() {
  return (
    <section className="clinic-feature home-clinic" id="our-clinic" aria-labelledby="hc-h">
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow" data-reveal="">Inside our clinic</span>
          <h2 id="hc-h" className="split h2" data-reveal=""><SplitWords>A Calm, Welcoming Space <span className="em">For Every Visit.</span></SplitWords></h2>
          <p className="lead" data-reveal="">Step inside our clinics in Bengaluru, from the patient education area where your dentist explains your care to the rooms where treatment takes place.</p>
        </div>
        <div className="cf-grid hc-grid">
          {photos.map(([image, alt, caption], i) => (
            <figure className="cf-item" data-reveal="" key={image}>
              <Photo name={image} alt={alt} sizes="(max-width: 639px) 78vw, (max-width: 999px) 46vw, 380px" />
              <figcaption><span aria-hidden="true">0{i + 1}</span>{caption}</figcaption>
            </figure>
          ))}
        </div>
        <p className="cf-more" data-reveal="">
          <Link className="btn btn-ghost" href="/clinics">Visit our clinics <span className="arrow" aria-hidden="true">→</span></Link>
          <Link className="btn btn-ghost" href="/gallery">See the smile gallery <span className="arrow" aria-hidden="true">→</span></Link>
        </p>
      </div>
    </section>
  );
}
