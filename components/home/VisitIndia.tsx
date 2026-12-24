import Link from "next/link";
import { SplitWords } from "@/components/shared/SplitWords";
import { emailHref, site } from "@/lib/site";

const steps: [string, string][] = [
  ["Before you fly", "Share X-rays and records before you arrive."],
  ["Plan in advance", "Discuss treatment options and timelines by email or WhatsApp."],
  ["When you land", "Appointments coordinated around your travel plans, where clinically appropriate."],
  ["In the chair", "Class B autoclave sterilisation and internationally recommended infection-control protocols."],
];

/** For patients travelling from another city or country. */
export function VisitIndia() {
  return (
    <section className="section" id="visit-india" aria-labelledby="vi-h">
      <div className="wrap visit-in">
        <div>
          <span className="eyebrow" data-reveal="">VISITING INDIA?</span>
          <h2 id="vi-h" className="split h2" data-reveal=""><SplitWords>Dental care for <span className="em">international visitors.</span></SplitWords></h2>
          <p className="lead" data-reveal="">Planning to be in Bengaluru? You can plan your consultation and treatment in advance, and share your records and X-rays before you arrive.</p>
          <div className="actions" data-reveal="">
            <Link className="btn" href="/tourism">Plan your visit <span className="arrow" aria-hidden="true">→</span></Link>
            <a className="btn btn-ghost" href={emailHref}>Email us</a>
            <a className="btn btn-ghost" href={site.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp us</a>
          </div>
        </div>
        <aside className="vi-pass" data-reveal="" aria-label="How visiting from abroad works">
          <div className="vi-pass-top">
            <div>
              <span>Welcome to</span>
              <b>Bengaluru</b>
            </div>
            <i aria-hidden="true">BLR</i>
          </div>
          <ol className="vi-steps">
            {steps.map(([title, text]) => (
              <li key={title}>
                <strong>{title}</strong>
                <span>{text}</span>
              </li>
            ))}
          </ol>
          <div className="vi-pass-foot">
            <span>Two clinics · Monday to Saturday</span>
            <span>10:00 AM – 7:30 PM</span>
          </div>
        </aside>
      </div>
    </section>
  );
}
