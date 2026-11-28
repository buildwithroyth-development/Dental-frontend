import { SplitWords } from "@/components/shared/SplitWords";
import { Shapes } from "@/components/shared/Shapes";

export function Safety() {
  return (
    <section className="section" id="safety" aria-labelledby="safe-h">
      <Shapes name="safety" />
      <div className="wrap">
        <div className="section-head split">
          <div>
            <span className="eyebrow" data-reveal="">YOUR WELLBEING MATTERS</span>
            <h2 id="safe-h" className="split h2" data-reveal=""><SplitWords>Thoughtful Care at <span className="em">Every Step.</span></SplitWords></h2>
          </div>
          <div>
            <p className="lead" data-reveal="">Your dental experience is about more than the treatment itself. Maintaining a clean, organised and hygienic clinical environment is an important part of patient care.</p>
            <p className="lead" data-reveal="">At Dr. Bobby Thomas Dental &amp; Implant Centre, patient wellbeing and clinical hygiene are important considerations throughout the dental visit.</p>
          </div>
        </div>
        <ul className="safety-line">
          <li data-reveal=""><svg viewBox="0 0 34 34" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true"><rect x="5" y="9" width="24" height="18" rx="4"/><path d="M10 9V6h14v3M12 18h10M17 13v10"/></svg><b>Instrument Sterilisation</b></li>
          <li data-reveal=""><svg viewBox="0 0 34 34" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true"><path d="M17 4c5 6 9 10 9 15a9 9 0 0 1-18 0c0-5 4-9 9-15z"/><path d="M13 20a4 4 0 0 0 4 4"/></svg><b>Clinical Hygiene</b></li>
          <li data-reveal=""><svg viewBox="0 0 34 34" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true"><path d="M5 24h24M8 24l3-12h12l3 12M14 12V7h6v5"/><path d="M24 5l2-2M27 8h3"/></svg><b>Surface Disinfection</b></li>
          <li data-reveal=""><svg viewBox="0 0 34 34" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M17 4l11 4v8c0 7-5 12-11 14C11 28 6 23 6 16V8z"/><path d="M12 17l3.5 3.5L22 14"/></svg><b>Patient Protection</b></li>
          <li data-reveal=""><svg viewBox="0 0 34 34" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true"><circle cx="17" cy="17" r="12"/><path d="M17 5v24M5 17h24M8.5 8.5l17 17"/></svg><b>Infection-Control Practices</b></li>
        </ul>
      </div>
    </section>
  );
}
