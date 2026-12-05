import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { images } from "@/lib/images";
import { clinics, doctors, site, treatments } from "@/lib/site";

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
            <a className="btn btn-ghost" href={site.phoneHref}>Call {site.phone}</a>
          </div>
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
