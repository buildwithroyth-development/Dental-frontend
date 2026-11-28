import Link from "next/link";
import { SplitWords } from "@/components/shared/SplitWords";
import { TreatmentGrid } from "./TreatmentGrid";
import { Shapes } from "@/components/shared/Shapes";

export function Treatments() {
  return (
    <section className="section alt" id="treatments" aria-labelledby="t-h">
      <Shapes name="treatments" />
      <div className="wrap">
        <div className="section-head split">
          <div>
            <span className="eyebrow" data-reveal="">WHAT WE OFFER</span>
            <h2 id="t-h" className="split h2" data-reveal=""><SplitWords>Comprehensive Dental Care for <span className="em">Every Smile.</span></SplitWords></h2>
          </div>
          <div>
            <p className="lead" data-reveal="">From preventive dental check-ups to advanced restorative and cosmetic procedures, we offer a range of dental treatments designed to support your oral health and smile goals.</p>
            <p className="lead" data-reveal="">Our team focuses on understanding your dental condition and explaining suitable treatment options so you can make informed decisions about your care.</p>
          </div>
        </div>
        <TreatmentGrid />
        <p className="more-link" data-reveal=""><Link className="link" href="/treatments">View all treatments →</Link></p>
      </div>
    </section>
  );
}
