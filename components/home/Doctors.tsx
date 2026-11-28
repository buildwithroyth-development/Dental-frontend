import Link from "next/link";
import { SplitWords } from "@/components/shared/SplitWords";
import { TeamGrid } from "@/components/shared/TeamGrid";
import { Shapes } from "@/components/shared/Shapes";

export function Doctors() {
  return (
    <section className="section" id="doctors" aria-labelledby="doc-h">
      <Shapes name="doctors" />
      <div className="wrap">
        <div className="section-head split">
          <div>
            <span className="eyebrow" data-reveal="">THE PEOPLE BEHIND YOUR SMILE</span>
            <h2 id="doc-h" className="split h2" data-reveal=""><SplitWords>Experienced Hands. <span className="em">Thoughtful Dental Care.</span></SplitWords></h2>
          </div>
          <div>
            <p className="lead" data-reveal="">A great dental experience begins with the right guidance. Our dental team brings together clinical experience and different areas of dental expertise to help patients receive appropriate care for their individual needs.</p>
            <p className="lead" data-reveal="">Get to know our doctors, explore their areas of expertise and discover who can guide you through your dental journey.</p>
          </div>
        </div>
        <TeamGrid />
        <p className="more-link" data-reveal=""><Link className="link" href="/doctors">Meet all our doctors →</Link></p>
      </div>
    </section>
  );
}
