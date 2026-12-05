import Image from "next/image";
import Link from "next/link";
import molar from "@/public/images/hero-molar.webp";
import { clinics, doctors, site, treatments } from "@/lib/site";

const figures = [
  { value: 30, suffix: "+", label: "Years of advanced dentistry" },
  { value: doctors.length, label: "Doctors" },
  { value: treatments.length, label: "Areas of treatment" },
  { value: clinics.length, label: "Clinics in Bengaluru" },
];

const points = [
  { title: "Natural teeth first", text: "Preserved wherever possible", icon: "M12 3l7 3v5c0 4.6-3 8.2-7 10-4-1.8-7-5.4-7-10V6z M9 12l2 2 4-4" },
  { title: "Implants & restoration", text: "Rebuild a complete smile", icon: "M7 4h10l-1 6H8z M10 10v2h4v-2 M9 14h6 M9.5 17h5 M11 20h2" },
  { title: "Personalised plans", text: "Made around your mouth", icon: "M12 12a4 4 0 100-8 4 4 0 000 8z M4 21c1-4.5 4-6.5 8-6.5s7 2 8 6.5" },
];

/* a strand of floss swept across the molar */
const floss = "M-60 505 C 90 520, 210 440, 360 435 C 520 430, 590 520, 730 495 S 850 400, 925 385";

function Floss({ d }: { d: string }) {
  return (
    <svg className="nh-floss" viewBox="0 0 1000 700" preserveAspectRatio="none" aria-hidden="true">
      <path d={d} />
      <path d={d} className="twist" />
    </svg>
  );
}

/* The header: the promise in the site's serif, a porcelain molar lit in gold, and three promises. */
export function Hero() {
  return (
    <section className="lp" aria-labelledby="h1">
      <div className="nh">
        <div className="nh-art">
          <span className="nh-disc" aria-hidden="true" />
          <span className="nh-shadow" aria-hidden="true" />
          <div className="nh-molar">
            <Image src={molar} alt="Illustration of a glossy porcelain molar" unoptimized loading="eager" fetchPriority="high" />
            <span className="nh-bounce" aria-hidden="true" style={{ maskImage: `url(${molar.src})`, WebkitMaskImage: `url(${molar.src})` }} />
          </div>
          <Floss d={floss} />
        </div>
        <div className="nh-copy">
          <span className="eyebrow">DENTAL &amp; IMPLANT CENTRE · BENGALURU</span>
          <h1 id="h1" data-nosplit>
            <span className="nh-line">Your Smile.</span>{" "}
            <span className="nh-line">Our Passion.</span>{" "}
            <span className="nh-line">Your Confidence.</span>
            <span className="sr-only"> Dental care in Bengaluru</span>
          </h1>
          <p className="nh-lead">Gentle, comprehensive dentistry that keeps your natural teeth strong and brings your smile back to life.</p>
          <div className="nh-actions">
            <Link className="nh-cta" href="/contact">Book a consultation <i aria-hidden="true">→</i></Link>
            <a className="nh-call" href={site.phoneHref}>Call {site.phone}</a>
          </div>
        </div>
        <ul className="nh-points">
          {points.map((p) => (
            <li key={p.title}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d={p.icon} /></svg>
              <span><b>{p.title}</b>{p.text}</span>
            </li>
          ))}
        </ul>
      </div>
      <ul className="lp-figures" aria-label="The clinic in figures">
        {figures.map((f) => (
          <li key={f.label}>
            <b><span data-count={f.value}>{f.value}</span>{f.suffix && <sup>{f.suffix}</sup>}</b>
            <span>{f.label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
