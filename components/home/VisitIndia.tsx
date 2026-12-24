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
      <div className="wrap">
        <div className="vi-head">
          <div>
            <span className="eyebrow" data-reveal="">VISITING INDIA?</span>
            <h2 id="vi-h" className="split h2" data-reveal=""><SplitWords>Dental care for <span className="em">international visitors.</span></SplitWords></h2>
          </div>
          <div>
            <p className="lead" data-reveal="">Planning to be in Bengaluru? You can plan your consultation and treatment in advance, and share your records and X-rays before you arrive.</p>
            <div className="actions" data-reveal="">
              <Link className="btn" href="/tourism">Plan your visit <span className="arrow" aria-hidden="true">→</span></Link>
              <a className="btn btn-ghost" href={emailHref}>Email us</a>
              <a className="btn btn-ghost" href={site.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp us</a>
            </div>
          </div>
        </div>

        <aside className="vi-pass" data-reveal="" aria-label="How visiting from abroad works">
          <div className="vi-main">
            <div className="vi-route" aria-hidden="true">
              <span>Your city</span>
              <i className="vi-line"><svg className="vi-plane" viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M21 15.5v-2L13.5 9V4.2a1.5 1.5 0 0 0-3 0V9L3 13.5v2l7.5-2.2v4.4l-2 1.5V21l3.5-1 3.5 1v-1.8l-2-1.5v-4.4z" /></svg></i>
              <span>Bengaluru</span>
            </div>
            <ol className="vi-steps">
              {steps.map(([title, text]) => (
                <li key={title}>
                  <strong>{title}</strong>
                  <span>{text}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="vi-stub">
            <span>Arrive at</span>
            <i aria-hidden="true">BLR</i>
            <b>Bengaluru</b>
            <small>Two clinics<br />Monday to Saturday<br />10:00 AM – 7:30 PM</small>
            <em aria-hidden="true" />
          </div>
        </aside>
      </div>
    </section>
  );
}
