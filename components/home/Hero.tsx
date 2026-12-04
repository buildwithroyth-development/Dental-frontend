import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { Shapes } from "@/components/shared/Shapes";
import { images } from "@/lib/images";
import { HeroClinics } from "./HeroClinics";

const rooms = [
  { photo: "clinic/waiting-scano", alt: "Waiting area with the Scano Air kiosk at the EGL dental clinic", position: "27% 50%", side: true },
  { photo: "clinic/reception", alt: "Reception desk at Dr. Bobby Thomas Dental Clinic, Bengaluru", position: "50% 60%", side: false },
  { photo: "clinic/treatment-room", alt: "Treatment room at the dental clinic", position: "50% 50%", side: true },
];

/* The page opens on the clinic itself: three photographs full screen (phones show the reception),
   then the promise, the introduction and the two clinics. */
export function Hero() {
  return (
    <>
      <div className="rooms cinema">
        {rooms.map((r) => (
          <div className={r.side ? "room side" : "room"} key={r.photo}>
            <Image src={images[r.photo]} alt={r.alt} fill sizes={r.side ? "(max-width: 959px) 1px, 32vw" : "(max-width: 959px) 100vw, 37vw"} style={{ objectPosition: r.position }} loading="eager" fetchPriority={r.side ? "auto" : "high"} />
          </div>
        ))}
        <p className="rooms-name">Dr. Bobby Thomas <span>Dental &amp; Implant Centre</span></p>
      </div>
      <section className="section hero" aria-labelledby="h1">
        <Shapes name="hero" />
        <div className="wrap hero-grid">
          <div>
            <span className="eyebrow rise">DR. BOBBY THOMAS DENTAL &amp; IMPLANT CENTRE | BENGALURU</span>
            <h1 id="h1" data-nosplit><span className="ln"><span>Your Smile.</span></span>{" "}<span className="ln"><span>Our Passion.</span></span>{" "}<span className="ln"><span className="em">Your Confidence.</span></span></h1>
            <svg className="smile hero-smile" viewBox="0 0 400 60" aria-hidden="true" preserveAspectRatio="none"><path d="M4 8 C 90 62, 310 62, 396 8" pathLength="1"/></svg>
          </div>
          <div className="hero-text rise" style={{ "--d": "450ms" } as CSSProperties}>
            <p className="lead">Experience thoughtful, personalised dental care at Dr. Bobby Thomas Dental &amp; Implant Centre in Bengaluru. With 30+ years of advanced dentistry, we focus on preserving natural teeth, restoring healthy smiles and providing comprehensive dental solutions tailored to individual needs.</p>
            <p>From routine dental check-ups and root canal treatments to dental implants and smile rehabilitation, our approach combines clinical experience, modern dental techniques and compassionate patient care.</p>
            <ul className="hero-chips" aria-label="Highlights">
              <li>Comprehensive Dental Care</li>
              <li>Personalised Treatment Plans</li>
              <li>Patient-Focused Approach</li>
            </ul>
            <div className="hero-actions">
              <Link className="btn" href="/contact">Book a consultation <span className="arrow" aria-hidden="true">→</span></Link>
              <a className="btn btn-ghost" href="#treatments">Explore treatments</a>
            </div>
          </div>
          <HeroClinics />
        </div>
      </section>
    </>
  );
}
