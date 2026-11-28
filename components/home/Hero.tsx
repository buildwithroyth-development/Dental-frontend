import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import heroBg from "@/public/images/hero-bg.jpg";
import { HeroClinics } from "./HeroClinics";

export function Hero() {
  return (
    <section className="hero story" aria-labelledby="h1">
      <div className="hs-stick">
        <div className="hs-bg" aria-hidden="true">
          <div className="hs-photo"><Image src={heroBg} alt="" priority sizes="(max-width: 799px) 100vw, 860px" /></div>
          <div className="hs-grad hs-g-warm"></div>
          <div className="hs-grad hs-g-side"></div>
          <div className="hs-grad hs-g-wash"></div>
          <div className="hs-grad hs-g-base"></div>
        </div>
        <div className="wrap hs-stage">
          <div className="hs-beats">
            <div className="hs-beat hs-b1">
              <span className="eyebrow rise">DR. BOBBY THOMAS DENTAL &amp; IMPLANT CENTRE | BENGALURU</span>
              <h1 id="h1" data-nosplit><span className="ln"><span>Your Smile.</span></span>{" "}<span className="ln"><span>Our Passion.</span></span>{" "}<span className="ln"><span className="em">Your Confidence.</span></span></h1>
              <svg className="smile hero-smile" viewBox="0 0 400 60" aria-hidden="true" preserveAspectRatio="none"><path d="M4 8 C 90 62, 310 62, 396 8" pathLength="1"/></svg>
            </div>
            <div className="hs-beat hs-b2">
              <p className="hs-stat"><b id="hsN">30</b><sup>+</sup><span>Years of Advanced Dentistry</span></p>
              <p className="lead">Experience thoughtful, personalised dental care at Dr. Bobby Thomas Dental &amp; Implant Centre in Bengaluru. With 30+ years of advanced dentistry, we focus on preserving natural teeth, restoring healthy smiles and providing comprehensive dental solutions tailored to individual needs.</p>
              <p className="lead">From routine dental check-ups and root canal treatments to dental implants and smile rehabilitation, our approach combines clinical experience, modern dental techniques and compassionate patient care.</p>
              <ul className="hs-chips" aria-label="Highlights">
                <li>Comprehensive Dental Care</li>
                <li>Personalised Treatment Plans</li>
                <li>Patient-Focused Approach</li>
              </ul>
            </div>
          </div>
          <div className="hs-actions rise" style={{ "--d": "900ms" } as CSSProperties}>
            <Link className="btn" href="/contact">Book a consultation <span className="arrow" aria-hidden="true">→</span></Link>
            <a className="btn btn-ghost" href="#treatments">Explore treatments</a>
          </div>
        </div>
        <ol className="hs-rail" aria-hidden="true"><li className="on">01</li><li className="bar"><i></i></li><li>02</li></ol>
        <HeroClinics />
        </div>
    </section>
  );
}
