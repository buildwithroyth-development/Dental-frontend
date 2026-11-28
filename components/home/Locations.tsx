import Link from "next/link";
import { SplitWords } from "@/components/shared/SplitWords";
import { ClinicCards } from "@/components/shared/ClinicCards";
import { Shapes } from "@/components/shared/Shapes";

export function Locations() {
  return (
    <section className="section" id="locations" aria-labelledby="loc-h">
      <Shapes name="locations" />
      <div className="wrap">
        <div className="section-head split">
          <div>
            <span className="eyebrow" data-reveal="">WE LOOK FORWARD TO WELCOMING YOU</span>
            <h2 id="loc-h" className="split h2" data-reveal=""><SplitWords>Find Your <span className="em">Way to Us.</span></SplitWords></h2>
          </div>
          <div>
            <p className="lead" data-reveal="">Visit Dr. Bobby Thomas Dental &amp; Implant Centre for personalised consultations and comprehensive dental care in Bengaluru.</p>
            <p className="lead" data-reveal="">Our clinic locations make it convenient for patients from nearby areas to access dental consultations and treatment.</p>
          </div>
        </div>
        <ClinicCards />
        <p className="more-link" data-reveal=""><Link className="link" href="/clinics">All clinic locations →</Link></p>
      </div>
    </section>
  );
}
