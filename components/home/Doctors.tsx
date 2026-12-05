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
          <p className="lead" data-reveal="">Seven doctors with different areas of expertise, so you see the right one for your concern.</p>
        </div>
        <TeamGrid />
        <p className="more-link" data-reveal=""><Link className="link" href="/doctors">Meet all our doctors →</Link></p>
      </div>
    </section>
  );
}
