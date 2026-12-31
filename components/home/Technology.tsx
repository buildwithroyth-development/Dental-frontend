import { SplitWords } from "@/components/shared/SplitWords";
import { TechnologyCards } from "@/components/shared/TechnologyCards";
import { Shapes } from "@/components/shared/Shapes";

export function Technology() {
  return (
    <section className="section" id="technology" aria-labelledby="tech-h">
      <Shapes name="technology" />
      <div className="wrap">
        <div className="section-head">
          <h2 id="tech-h" className="split h2" data-reveal="">
            <SplitWords>Technology <span className="em">We Use.</span></SplitWords>
          </h2>
        </div>
        <TechnologyCards showAll />
      </div>
    </section>
  );
}
