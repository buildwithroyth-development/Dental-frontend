import { SplitWords } from "@/components/shared/SplitWords";
import { Shapes } from "@/components/shared/Shapes";

export function WhyUs() {
  return (
    <section className="section alt" id="why" aria-labelledby="why-h">
      <Shapes name="why" />
      <div className="wrap">
        <div className="head-c">
          <span className="eyebrow" data-reveal="">THE DIFFERENCE IS IN OUR CARE</span>
          <h2 id="why-h" className="split h2" data-reveal=""><SplitWords>More Than Dental Treatment. <span className="em">A Better Dental Experience.</span></SplitWords></h2>
          <p className="lead" data-reveal="">Choosing the right dental clinic is an important decision. At Dr. Bobby Thomas Dental &amp; Implant Centre, we believe good dentistry is about understanding patients, preserving natural teeth wherever possible and providing appropriate treatment recommendations.</p>
        </div>
        <div className="yrs-row" data-reveal="">
          <span className="big"><span id="yrs">30</span><sup>+</sup></span>
          <div><h3>Years of Advanced Dentistry</h3><p>A long-standing commitment to providing comprehensive dental care.</p></div>
        </div>
        <div className="why-grid">
          <article className="wcard" data-reveal=""><span className="badge" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M8 3.5c-2.4 0-4 1.8-4 4.4 0 2.4 1 3.8 1.4 6.6.5 3 1 6 2.6 6 1.5 0 1.3-5 3-5h2c1.7 0 1.5 5 3 5 1.6 0 2.1-3 2.6-6 .4-2.8 1.4-4.2 1.4-6.6 0-2.6-1.6-4.4-4-4.4-1.4 0-2.1.8-4 .8s-2.6-.8-4-.8z"/></svg></span><span className="num">01</span><h3>Conservative Dental Approach</h3><p>We assess whether a natural tooth can be preserved before considering replacement options.</p></article>
          <article className="wcard" data-reveal=""><span className="badge" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="4" width="14" height="17" rx="2.5"/><path d="M9 4.5h6M9 11l2 2 4-4M9 17h6"/></svg></span><span className="num">02</span><h3>Personalised Treatment Plans</h3><p>Dental recommendations based on individual oral health conditions and patient expectations.</p></article>
          <article className="wcard" data-reveal=""><span className="badge" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><path d="M16.5 13.5v6M13.5 16.5h6"/></svg></span><span className="num">03</span><h3>Comprehensive Dental Solutions</h3><p>A range of treatments covering preventive, restorative, cosmetic and implant dentistry.</p></article>
          <article className="wcard" data-reveal=""><span className="badge" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7a2.5 2.5 0 0 1-2.5 2.5H10l-4.5 4v-4A1.5 1.5 0 0 1 4 14.5z"/><path d="M8 9h8M8 12h5"/></svg></span><span className="num">04</span><h3>Clear Communication</h3><p>We explain dental conditions, treatment alternatives and associated considerations.</p></article>
          <article className="wcard" data-reveal=""><span className="badge" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg></span><span className="num">05</span><h3>Patient Comfort</h3><p>A considerate approach that helps patients feel comfortable and informed.</p></article>
        </div>
      </div>
    </section>
  );
}
