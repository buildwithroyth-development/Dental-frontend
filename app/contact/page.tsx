import { Suspense, type CSSProperties } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AppointmentForm, AppointmentFormFromLink } from "@/components/contact/AppointmentForm";
import { ClinicMaps } from "@/components/shared/ClinicMap";
import { Crumbs } from "@/components/shared/Crumbs";
import { PageMotion } from "@/components/shared/PageMotion";
import { SplitWords } from "@/components/shared/SplitWords";
import { clinics, emailHref, site } from "@/lib/site";
import { JsonLd } from "@/components/shared/JsonLd";
import { clinicSchema } from "@/lib/seo";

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
            <div className="quick two-up">
              {clinics.map((c) => (
                <a className="qc" href={c.phoneHref} data-reveal="" key={c.id}>
                  <span className="ic" aria-hidden="true"><svg {...lineIcon}><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" /></svg></span>
                  <span><small>{c.name.split(",")[0]}</small><b>{c.phone}</b></span>
                </a>
              ))}
              <a className="qc qc-mail" href={emailHref} data-reveal="">
                <span className="ic" aria-hidden="true"><svg {...lineIcon}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3.5 7l8.5 6 8.5-6" /></svg></span>
                <span><small>Outside India? Email us</small><b>{site.email}</b></span>
              </a>
            </div>
            <div className="ct-qr" data-reveal="">
              <h2>Scan to chat on WhatsApp</h2>
              <div className="qr-list">
                {clinics.map((c) => (
                  <a className="qr" href={c.whatsapp} target="_blank" rel="noopener noreferrer" key={c.id}>
                    <Image src={`/qr/whatsapp-${c.id}.svg`} alt={`WhatsApp QR code for the ${c.name} clinic, ${c.phone}`} width={160} height={160} unoptimized />
                    <b>{c.name.split(",")[0]}</b>
                    <small>{c.phone}</small>
                  </a>
                ))}
              </div>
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
                    <a className="cl-phone" href={c.phoneHref}>{c.phone}</a>
                  </div>
                  <a className="go" href={c.map} target="_blank" rel="noopener noreferrer">Directions <span aria-hidden="true">↗</span></a>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="wrap ct-maps">
          <h2 className="split" data-reveal=""><SplitWords>Find us on the map</SplitWords></h2>
          <ClinicMaps />
        </div>
      </section>
      <PageMotion title="Contact Us" />
      {clinics.map((c) => <JsonLd data={clinicSchema(c.id)} key={c.id} />)}
    </main>
  );
}
