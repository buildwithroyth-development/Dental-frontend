import Link from "next/link";
import { SplitWords } from "@/components/shared/SplitWords";
import { TreatmentExplorer } from "@/components/treatments/TreatmentExplorer";
import { Shapes } from "@/components/shared/Shapes";

export function Treatments() {
  return (
    <section className="section alt" id="treatments" aria-labelledby="t-h">
      <Shapes name="treatments" />
      <div className="wrap">
        <div className="section-head split">
          <div>
            <span className="eyebrow" data-reveal="">WHAT WE OFFER</span>
            <h2 id="t-h" className="split h2" data-reveal=""><SplitWords>Treatments for <span className="em">Every Smile.</span></SplitWords></h2>
          </div>
          <div>
            <p className="lead" data-reveal="">From your regular check-up to implants and smile design. Choose a treatment and see where it works in the mouth.</p>
          </div>
        </div>
        <TreatmentExplorer />
        <p className="explorer-links">
          <Link className="link" href="/treatments">View all treatments →</Link>
          <Link className="link" href="/treatments/dentofacial-care">Dentofacial Care →</Link>
        </p>
      </div>
    </section>
  );
}
