import Link from "next/link";
import { Shapes } from "@/components/shared/Shapes";
import { SplitWords } from "@/components/shared/SplitWords";
import { TechnologyCards } from "@/components/shared/TechnologyCards";

export function Technology() {
  return (
    <section className="section" id="technology" aria-labelledby="tech-h">
      <Shapes name="technology" />
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow" data-reveal="">ADVANCED CARE</span>
          <h2 id="tech-h" className="split h2" data-reveal="">
            <SplitWords>Technology <span className="em">We Use.</span></SplitWords>
          </h2>
        </div>
        <TechnologyCards />
        <p className="more-link" data-reveal=""><Link className="link" href="/technology">All our technology →</Link></p>
      </div>
    </section>
  );
}
