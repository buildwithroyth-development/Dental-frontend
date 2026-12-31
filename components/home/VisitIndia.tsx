import Link from "next/link";
import { SplitWords } from "@/components/shared/SplitWords";
import { emailHref, site } from "@/lib/site";
import { VisitFlight } from "./VisitFlight";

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
      <div className="wrap">
        <div className="vi-head">
          <div>
            <h2 id="vi-h" className="split h2" data-reveal=""><SplitWords>Dental care for <span className="em">international visitors.</span></SplitWords></h2>
            <p className="lead" data-reveal="">Planning to be in Bengaluru? You can plan your consultation and treatment in advance, and share your records and X-rays before you arrive.</p>
            <div className="actions" data-reveal="">
              <Link className="btn" href="/tourism">Plan your visit <span className="arrow" aria-hidden="true">→</span></Link>
              <a className="btn btn-ghost" href={emailHref}>Email us</a>
              <a className="btn btn-ghost" href={site.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp us</a>
            </div>
          </div>
          <VisitFlight />
        </div>

        <ol className="vi-steps" data-reveal="" aria-label="How visiting from abroad works">
          {steps.map(([title, text]) => (
            <li key={title}>
              <strong>{title}</strong>
              <span>{text}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
