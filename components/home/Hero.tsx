import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { images } from "@/lib/images";
import { clinics, doctors, treatments } from "@/lib/site";

const figures = [
  { value: 30, suffix: "+", label: "Years of advanced dentistry" },
  { value: doctors.length, label: "Doctors" },
  { value: treatments.length, label: "Areas of treatment" },
  { value: clinics.length, label: "Clinics in Bengaluru" },
];

const phrases = ["Your Smile.", "Our Passion.", "Your Confidence."];

const at = (n: number) => ({ "--n": n }) as CSSProperties;

/* The opening shot, three panels like a film still: Dr. Bobby Thomas, the promise, the clinic. */
export function Hero() {
  return (
    <section className="lp" aria-labelledby="h1">
      <div className="lp-main">
        <div className="lp-title">
          <h1 id="h1" className="lp-promise" data-nosplit>
            {phrases.map((p, i) => <span className="lp-say" style={at(i)} key={p}><span>{p}</span></span>).flatMap((el, i) => (i ? [" ", el] : [el]))}
            <span className="sr-only"> Dental care in Bengaluru</span>
          </h1>
          <svg className="lp-arc" viewBox="0 0 400 60" aria-hidden="true" preserveAspectRatio="none"><path d="M4 8 C 90 62, 310 62, 396 8" pathLength="1" /></svg>
          <p className="lp-lead">Comprehensive dental care that <em style={at(0)}>preserves natural teeth</em> and <em style={at(1)}>restores healthy smiles.</em></p>
          <div className="lp-actions">
            <Link className="btn" href="/contact">Book a consultation <span className="arrow" aria-hidden="true">→</span></Link>
          </div>
          <ul className="lp-clinics" aria-label="Our clinics">
            {clinics.map((c) => (
              <li key={c.id}>
                <Link href={`/clinics/${c.id}`}>
                  <svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11Z" />
                    <circle cx="12" cy="10" r="2.5" />
                  </svg>
                  {c.name}
                </Link>
                <a className="lp-phone" href={c.phoneHref}>{c.phone}</a>
              </li>
            ))}
          </ul>
        </div>
        <div className="lp-panel lp-doc">
          <Image src={images["doctor-bobby-thomas"]} alt="Dr. Bobby Thomas, Dentist and Implantologist" fill sizes="(max-width: 959px) 50vw, 28vw" loading="eager" fetchPriority="high" />
        </div>
        <div className="lp-panel lp-place">
          <Image src={images["clinic/reception"]} alt="Reception desk at the dental clinic, Bengaluru" fill sizes="(max-width: 959px) 50vw, 28vw" loading="eager" />
        </div>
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
