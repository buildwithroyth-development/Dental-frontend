import Link from "next/link";
import { SplitWords } from "@/components/shared/SplitWords";
import { emailHref, site } from "@/lib/site";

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
        <ul data-reveal="">
          <li>Share X-rays and records before you arrive</li>
          <li>Discuss treatment options and timelines in advance</li>
          <li>Appointments coordinated around your travel plans, where clinically appropriate</li>
          <li>Class B autoclave sterilisation and internationally recommended infection-control protocols</li>
        </ul>
      </div>
    </section>
  );
}
