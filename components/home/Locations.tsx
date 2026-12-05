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
          <p className="lead" data-reveal="">Two clinics in Bengaluru: EGL Domlur and Magrath Road, opposite Garuda Mall.</p>
        </div>
        <ClinicCards />
        <p className="more-link" data-reveal=""><Link className="link" href="/clinics">All clinic locations →</Link></p>
      </div>
    </section>
  );
}
