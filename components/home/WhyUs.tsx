import { SplitWords } from "@/components/shared/SplitWords";
import { Shapes } from "@/components/shared/Shapes";

const reasons = [
  ["Conservative Dental Approach", "We assess whether a natural tooth can be preserved before considering replacement options."],
  ["Personalised Treatment Plans", "Dental recommendations based on individual oral health conditions and patient expectations."],
  ["Comprehensive Dental Solutions", "A range of treatments covering preventive, restorative, cosmetic and implant dentistry."],
  ["Clear Communication", "We explain dental conditions, treatment alternatives and associated considerations."],
  ["Patient Comfort", "A considerate approach that helps patients feel comfortable and informed."],
];

/* The 30+ years stand on one tall panel; the five reasons run beside it as numbered rows. */
export function WhyUs() {
  return (
    <section className="section alt" id="why" aria-labelledby="why-h">
      <Shapes name="why" />
      <div className="wrap">
        <div className="section-head split">
          <div>
            <span className="eyebrow" data-reveal="">THE DIFFERENCE IS IN OUR CARE</span>
            <h2 id="why-h" className="split h2" data-reveal=""><SplitWords>More Than Dental Treatment. <span className="em">A Better Dental Experience.</span></SplitWords></h2>
          </div>
          <p className="lead" data-reveal="">Choosing the right dental clinic is an important decision. At Dr. Bobby Thomas Dental &amp; Implant Centre, we believe good dentistry is about understanding patients, preserving natural teeth wherever possible and providing appropriate treatment recommendations.</p>
        </div>
        <div className="why-split">
          <div className="why-years" data-reveal="">
            <p className="big"><span id="yrs">30</span><sup>+</sup></p>
            <div>
              <h3>Years of Advanced Dentistry</h3>
              <p>A long-standing commitment to providing comprehensive dental care.</p>
            </div>
            <svg className="smile" viewBox="0 0 400 60" aria-hidden="true" preserveAspectRatio="none"><path d="M4 8 C 90 62, 310 62, 396 8" /></svg>
          </div>
          <ol className="why-rows">
            {reasons.map(([title, text], i) => (
              <li data-reveal="" key={title}>
                <span className="n" aria-hidden="true">0{i + 1}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
