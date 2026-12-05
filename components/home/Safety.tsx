import { SplitWords } from "@/components/shared/SplitWords";

const steps: [string, React.ReactNode][] = [
  ["Instrument Sterilisation", <><rect x="5" y="9" width="24" height="18" rx="4" pathLength="1" key="3750305" /><path d="M10 9V6h14v3M12 18h10M17 13v10" pathLength="1" key="5546382" /></>],
  ["Clinical Hygiene", <><path d="M17 4c5 6 9 10 9 15a9 9 0 0 1-18 0c0-5 4-9 9-15z" pathLength="1" key="5350354" /><path d="M13 20a4 4 0 0 0 4 4" pathLength="1" key="6252355" /></>],
  ["Surface Disinfection", <><path d="M5 24h24M8 24l3-12h12l3 12M14 12V7h6v5" pathLength="1" key="1824045" /><path d="M24 5l2-2M27 8h3" pathLength="1" key="4875921" /></>],
  ["Patient Protection", <><path d="M17 4l11 4v8c0 7-5 12-11 14C11 28 6 23 6 16V8z" pathLength="1" key="2043578" /><path d="M12 17l3.5 3.5L22 14" pathLength="1" key="5309777" /></>],
  ["Infection-Control Practices", <><circle cx="17" cy="17" r="12" pathLength="1" key="8950508" /><path d="M17 5v24M5 17h24M8.5 8.5l17 17" pathLength="1" key="3959044" /></>],
];

/* A line of gold runs through the five precautions, lighting each as it arrives. */
export function Safety() {
  return (
    <section className="section cc" id="safety" aria-labelledby="safe-h">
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
        <div className="cc-track">
          <span className="cc-line" aria-hidden="true"><i /></span>
          <ol>
            {steps.map(([name, icon], i) => (
              <li key={name}>
                <span className="cc-gem" aria-hidden="true">
                  <svg viewBox="0 0 34 34" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">{icon}</svg>
                </span>
                <small aria-hidden="true">0{i + 1}</small>
                <b>{name}</b>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
