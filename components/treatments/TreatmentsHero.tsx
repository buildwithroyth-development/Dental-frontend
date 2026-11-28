import type { CSSProperties } from "react";
import Link from "next/link";
import { Shapes } from "@/components/shared/Shapes";

const delay = (value: string) => ({ "--d": value }) as CSSProperties;

export function TreatmentsHero() {
  return (
    <section className="tr-hero" aria-labelledby="tr-h1">
      <Shapes name="treatmentsHero" />
      <div className="wrap tr-hero-in">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Treatments</span>
        </nav>
        <span className="eyebrow tr-in" style={delay("100ms")}>WHAT WE OFFER</span>
        <h1 id="tr-h1" className="tr-title">
          <span className="ln"><span>Comprehensive Dental Care</span></span>{" "}
          <span className="ln"><span>for <span className="em">Every Smile.</span></span></span>
        </h1>
        <div className="tr-hero-foot">
          <p className="lead tr-in" style={delay("700ms")}>From preventive dental check-ups to advanced restorative and cosmetic procedures, we offer a range of dental treatments designed to support your oral health and smile goals.</p>
          <p className="lead tr-in" style={delay("820ms")}>Our team focuses on understanding your dental condition and explaining suitable treatment options so you can make informed decisions about your care.</p>
        </div>
      </div>
    </section>
  );
}
