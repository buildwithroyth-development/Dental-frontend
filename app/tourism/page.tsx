import type { Metadata } from "next";
import Link from "next/link";
import { Crumbs } from "@/components/shared/Crumbs";
import { CtaBand } from "@/components/shared/CtaBand";
import { PageMotion } from "@/components/shared/PageMotion";
import { Photo } from "@/components/shared/Photo";
import { SmileArc } from "@/components/shared/SmileArc";
import { SplitWords } from "@/components/shared/SplitWords";
import { emailHref, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Dental Tourism in Bengaluru | Dr. Bobby Thomas Dental Centre",
  description:
    "Planning dental treatment in Bengaluru? Contact Dr. Bobby Thomas Dental & Implant Centre to discuss consultation, treatment planning and appointment scheduling before your visit.",
};

const steps: [title: string, text: string][] = [
  ["Plan Before You Arrive", "Share your dental concerns and available records to help the clinic understand your requirements before your visit."],
  ["Understand Your Treatment Options", "Discuss possible procedures, estimated treatment timelines and the need for further clinical examination."],
  ["Plan Your Appointments", "Where clinically appropriate, appointment schedules can be coordinated around your travel plans."],
  ["Comprehensive Dental Solutions", "Enquire about dental implants, crowns, veneers, smile rehabilitation and other restorative and cosmetic treatments."],
];

export default function TourismPage() {
  return (
    <main id="main">
      <section className="page-hero">
        <div className="wrap">
          <Crumbs current="Visiting from another city or country" />
          <div className="hero-2">
            <div>
              <span className="eyebrow" data-reveal="">Dental tourism</span>
              <h1 className="split">
                <SplitWords>Your Dental Treatment, Planned Around <span className="em">Your Journey.</span></SplitWords>
              </h1>
              <SmileArc />
              <p className="lead" data-reveal="">Travelling for dental treatment requires careful planning, clear communication and an understanding of the procedures involved.</p>
              <p className="lead" data-reveal="">At Dr. Bobby Thomas Dental &amp; Implant Centre, patients visiting Bengaluru from other cities or countries can enquire about consultation and treatment planning before their visit.</p>
              <p className="lead" data-reveal="">Where appropriate, patients may share relevant dental records and X-rays for an initial discussion with the clinic.</p>
              <div className="actions" data-reveal="">
                <Link className="btn" href="/contact?treatment=tourism">Book a consultation <span className="arrow" aria-hidden="true">→</span></Link>
                <a className="btn btn-ghost" href={site.whatsapp} target="_blank" rel="noopener noreferrer">Share records on WhatsApp</a>
                <a className="btn btn-ghost" href={emailHref}>Email us</a>
              </div>
              <p className="abroad" data-reveal="">Contacting us from abroad? Write to <a className="link" href={emailHref}>{site.email}</a></p>
            </div>
            <Photo name="tourism" alt="Bengaluru" mask priority />
          </div>
        </div>
      </section>
      <div className="wrap" style={{ paddingBottom: "var(--section)" }}>
        <section className="row" style={{ display: "block" }}>
          <div className="grid grid-2">
            {steps.map(([title, text], i) => (
              <article className="card" data-reveal="" key={title}>
                <span className="num">0{i + 1}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>
      </div>
      <CtaBand />
      <PageMotion title="Visiting Bengaluru" />
    </main>
  );
}
