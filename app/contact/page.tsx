import { Suspense, type CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { AppointmentForm, AppointmentFormFromLink } from "@/components/contact/AppointmentForm";
import { Crumbs } from "@/components/shared/Crumbs";
import { PageMotion } from "@/components/shared/PageMotion";
import { SplitWords } from "@/components/shared/SplitWords";
import { clinics, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Dr. Bobby Thomas Dental Clinic | Bengaluru",
  description:
    "Contact Dr. Bobby Thomas Dental & Implant Centre in Bengaluru to book dental consultations, enquire about treatments or get clinic directions.",
};

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

const lineIcon = {
  viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round",
} as const;

export default function ContactPage() {
  return (
    <main id="main">
      <section className="ct">
        <div className="wrap ct-grid">
          <div className="ct-intro">
            <Crumbs current="Contact" />
            <span className="eyebrow rise">Contact us</span>
            <h1 className="split"><SplitWords>Let&apos;s Plan <span className="em">Your Visit.</span></SplitWords></h1>
            <p className="lead rise" style={delay(120)}>Have questions about your dental health or want to explore available treatment options? Get in touch with Dr. Bobby Thomas Dental &amp; Implant Centre. Our team can help you with appointment enquiries, clinic information and treatment consultations.</p>
            {/* Email card to be added once the clinic confirms an address. */}
            <div className="quick">
              <a className="qc" href={site.phoneHref} data-reveal="">
                <span className="ic" aria-hidden="true"><svg {...lineIcon}><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" /></svg></span>
                <span><small>Phone</small><b>{site.phone}</b></span>
              </a>
              <a className="qc" href={site.whatsapp} target="_blank" rel="noopener noreferrer" data-reveal="">
                <span className="ic" aria-hidden="true"><svg {...lineIcon}><path d="M4 20l1.3-3.9A8 8 0 1 1 8 19z" /><path d="M9 9.5c.3 2 2.2 4.1 4.5 4.6l1.2-1.2 2 .9c-.3 1.3-1.3 1.9-2.4 1.8C10.6 15.2 8 12.4 7.8 9.8 7.7 8.6 8.4 7.6 9.6 7.4l.8 2z" /></svg></span>
                <span><small>WhatsApp</small><b>Message the clinic</b></span>
              </a>
            </div>
          </div>

          {/* the reveal sits here because the form is swapped once the link is read */}
          <div className="ct-form" data-reveal="scale">
            <Suspense fallback={<AppointmentForm />}>
              <AppointmentFormFromLink />
            </Suspense>
          </div>

          <div className="ct-clinics">
            <h2 className="split" data-reveal=""><SplitWords>Our clinics</SplitWords></h2>
            <div className="cl-list">
              {clinics.map((c) => (
                <div className="cl" data-reveal="" key={c.id}>
                  <span className="ic" aria-hidden="true"><svg {...lineIcon}><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg></span>
                  <div>
                    <h3><Link href={`/clinics/${c.id}`}>{c.name}</Link></h3>
                    <address>{c.address}</address>
                  </div>
                  <a className="go" href={c.map} target="_blank" rel="noopener noreferrer">Directions <span aria-hidden="true">↗</span></a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <PageMotion />
    </main>
  );
}
