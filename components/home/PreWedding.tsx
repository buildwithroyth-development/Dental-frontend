import Link from "next/link";
import { Photo } from "@/components/shared/Photo";
import { Shapes } from "@/components/shared/Shapes";

export function PreWedding() {
  return (
    <section className="section" style={{ paddingTop: "0" }} aria-labelledby="wed-h">
      <Shapes name="wedding" />
      <div className="wrap">
        <div className="wed" data-reveal="">
          <div className="copy">
            <span className="eyebrow">YOUR MOMENT, YOUR SMILE</span>
            <h2 id="wed-h">A Beautiful Smile for Your Most <span className="em">Beautiful Moments.</span></h2>
            <p className="lead" style={{ marginTop: "1.2rem" }}>Your wedding day is filled with unforgettable moments, beautiful photographs and memories that last a lifetime. Feel confident about your smile with a personalised pre-wedding dental consultation at Dr. Bobby Thomas Dental &amp; Implant Centre.</p>
            <p className="lead">Whether you want to improve tooth colour, explore teeth alignment options or enhance your overall smile, our dental team can help you understand the available treatments and plan according to your requirements and wedding timeline.</p>
            <h3>Treatments to Explore</h3>
            <ul className="chips" style={{ listStyle: "none", padding: "0" }}>
              <li className="chip">Professional Teeth Whitening</li><li className="chip">Smile Design and Enhancement</li><li className="chip">Teeth Alignment</li><li className="chip">Veneers and Cosmetic Dentistry</li><li className="chip">Dental Cleaning and Polishing</li>
            </ul>
            <div style={{ marginTop: "1.8rem" }}><Link className="btn" href="/contact?treatment=pre-wedding">Book a consultation <span className="arrow" aria-hidden="true">→</span></Link></div>
          </div>
          <div className="wed-media lay" data-layers="" data-range="100">
            <div className="ly ly-a" data-depth="0.12"><Photo name="pre-wedding" alt="A smiling bride in red bridal wear" uncover delay="150ms" /></div>
          </div>
        </div>
      </div>
    </section>
  );
}
