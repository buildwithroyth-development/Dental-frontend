import Link from "next/link";
import { Photo } from "@/components/shared/Photo";

const options = ["Professional Teeth Whitening", "Smile Design and Enhancement", "Teeth Alignment", "Veneers and Cosmetic Dentistry", "Dental Cleaning and Polishing"];

/** The wedding section: copy, portrait and the treatments on offer. */
export function PreWedding() {
  return (
    <section className="wd" id="wedding" aria-labelledby="wed-h">
      <div className="wd-stage">
        <div className="wd-grid">
          <div className="wd-copy">
            <h2 id="wed-h">A Beautiful Smile for Your Most <span className="em">Beautiful Moments.</span></h2>
            <p>Your wedding day is filled with unforgettable moments, beautiful photographs and memories that last a lifetime. Feel confident about your smile with a personalised pre-wedding dental consultation at Dr. Bobby Thomas Dental &amp; Implant Centre.</p>
          </div>
          <div className="wd-frame">
            <div className="wd-photo"><Photo name="pre-wedding" alt="A smiling couple in wedding clothes" sizes="(max-width: 959px) 80vw, 460px" /></div>
            <span className="wd-corners" aria-hidden="true"><i /><i /><i /><i /></span>
          </div>
          <div className="wd-side">
            <p>Whether you want to improve tooth colour, explore teeth alignment options or enhance your overall smile, our dental team can help you understand the available treatments and plan according to your requirements and wedding timeline.</p>
            <h3>Treatments to Explore</h3>
            <ol>{options.map((o) => <li key={o}>{o}</li>)}</ol>
            <Link className="btn" href="/contact?treatment=pre-wedding-smile">Book a consultation <span className="arrow" aria-hidden="true">→</span></Link>
          </div>
        </div>
      </div>
    </section>
  );
}
