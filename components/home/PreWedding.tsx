import Link from "next/link";
import type { CSSProperties } from "react";
import { Photo } from "@/components/shared/Photo";

const options = ["Professional Teeth Whitening", "Smile Design and Enhancement", "Teeth Alignment", "Veneers and Cosmetic Dentistry", "Dental Cleaning and Polishing"];

/* gold flecks: left, top, size, seconds per fall, delay */
const flecks = [[6, 4, 7, 11, 0], [14, 30, 5, 14, -6], [23, 12, 9, 12, -3], [37, 2, 5, 16, -9], [62, 8, 6, 13, -2], [71, 24, 9, 15, -11], [80, 3, 5, 12, -5], [91, 18, 7, 17, -8], [96, 40, 5, 13, -1], [3, 52, 6, 15, -12]];

/** The wedding scene. On wide screens it holds while the portrait opens, the camera corners close in and the treatments light up. */
export function PreWedding() {
  return (
    <section className="wd" id="wedding" aria-labelledby="wed-h">
      <div className="wd-stage">
        <p className="wd-word" aria-hidden="true">Your moment · Your smile · Your moment</p>
        <div className="wd-flecks" aria-hidden="true">
          {flecks.map(([x, y, s, t, d]) => <i key={x} style={{ left: `${x}%`, top: `${y}%`, "--s": `${s}px`, "--t": `${t}s`, "--dl": `${d}s` } as CSSProperties} />)}
        </div>
        <div className="wd-grid">
          <div className="wd-copy">
            <span className="eyebrow">YOUR MOMENT, YOUR SMILE</span>
            <h2 id="wed-h">A Beautiful Smile for Your Most <span className="em">Beautiful Moments.</span></h2>
            <p>Your wedding day is filled with unforgettable moments, beautiful photographs and memories that last a lifetime. Feel confident about your smile with a personalised pre-wedding dental consultation at Dr. Bobby Thomas Dental &amp; Implant Centre.</p>
          </div>
          <div className="wd-frame">
            <div className="wd-photo"><Photo name="pre-wedding" alt="A smiling bride in red bridal wear" sizes="(max-width: 959px) 80vw, 460px" /></div>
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
