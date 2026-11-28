import Link from "next/link";
import { site } from "@/lib/site";
import { SplitWords } from "./SplitWords";

/** Closing appointment message used at the foot of inner pages. */
export function CtaBand() {
  return (
    <section className="cta-band">
      <div className="wrap">
        <span className="eyebrow" data-reveal="">Your next step starts here</span>
        <h2 className="split" data-reveal=""><SplitWords>Let&apos;s Talk About Your Smile.</SplitWords></h2>
        <svg className="smile draw" viewBox="0 0 400 60" aria-hidden="true" preserveAspectRatio="none">
          <path d="M4 8 C 90 62, 310 62, 396 8" />
        </svg>
        <p className="lead" data-reveal="">
          Take the first step towards better oral health with a personalised dental consultation at Dr. Bobby Thomas Dental &amp; Implant Centre, Bengaluru.
        </p>
        <div className="actions" data-reveal="">
          <Link className="btn" href="/contact">Book a consultation <span className="arrow" aria-hidden="true">→</span></Link>
          <a className="btn btn-ghost" href={site.whatsapp} target="_blank" rel="noopener noreferrer">Message on WhatsApp</a>
        </div>
      </div>
    </section>
  );
}
