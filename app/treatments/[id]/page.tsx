import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Crumbs } from "@/components/shared/Crumbs";
import { CtaBand } from "@/components/shared/CtaBand";
import { Faq } from "@/components/shared/Faq";
import { PageMotion } from "@/components/shared/PageMotion";
import { Photo } from "@/components/shared/Photo";
import { SplitWords } from "@/components/shared/SplitWords";
import { SectionBody, sectionHeading } from "@/components/treatment/SectionBody";
import { areas } from "@/lib/areas";
import { treatmentDetails } from "@/lib/content";
import { clinics, site, treatments } from "@/lib/site";
import { JsonLd } from "@/components/shared/JsonLd";
import { faqSchema } from "@/lib/seo";

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

const reasons: [string, string][] = [
  ["30+ Years of Advanced Dentistry", "A long-standing commitment to providing comprehensive dental care."],
  ["Conservative Dental Approach", "We assess whether a natural tooth can be preserved before considering replacement options."],
  ["Personalised Treatment Plans", "Dental recommendations based on individual oral health conditions and patient expectations."],
  ["Clear Communication", "We explain dental conditions, treatment alternatives and associated considerations."],
];

/* the services the clinic wants found by neighbourhood, as they read in a sentence */
const local: Record<string, string> = { "dental-implants": "dental implants", "invisalign": "Invisalign", "root-canal": "root canal treatment", "laser-microscopic-dentistry": "laser dentistry" };

/* every id is prerendered from the list below, so navigation need not be validated as instant */
export const instant = false;

export function generateStaticParams() {
  return treatments.map((t) => ({ id: t.id }));
}

export async function generateMetadata({ params }: PageProps<"/treatments/[id]">): Promise<Metadata> {
  const { id } = await params;
  const detail = treatmentDetails[id];
  if (!detail) return {};
  return { title: detail.seoTitle, description: detail.meta, keywords: detail.keywords };
}

export default async function TreatmentPage({ params }: PageProps<"/treatments/[id]">) {
  const { id } = await params;
  const index = treatments.findIndex((t) => t.id === id);
  if (index < 0) notFound();
  const treatment = treatments[index];
  const detail = treatmentDetails[id];
  /* this page is led by the clinic's poster, and its packages are booked at the EGL clinic */
  const poster = id === "pre-wedding-smile";
  const desk = poster ? clinics.find((c) => c.id === "egl")! : site;
  const related = [1, 2, 3].map((k) => treatments[(index + k) % treatments.length]);
  /* ids carry the treatment, because a page left behind can stay in the document */
  const sections = detail.sections.map((section, i) => ({ id: `${id}-${i}`, section }));

  return (
    <main id="main">
      <section className={poster ? "tp-hero poster" : "tp-hero"}>
        <div className="wrap">
          <Crumbs trail={[["Treatments", "/treatments"]]} current={treatment.name} />
          <div className="tp-hero-grid">
            <div>
              <h1 className={detail.heading.length > 45 ? "split long" : "split"}><SplitWords>{detail.heading}</SplitWords></h1>
              {detail.intro.map((text, i) => <p className="lead rise" style={delay(110 + i * 40)} key={text}>{text}</p>)}
              <div className="actions rise" style={delay(220)}>
                <Link className="btn" href={`/contact?treatment=${id}`}>Book a consultation <span className="arrow" aria-hidden="true">→</span></Link>
                <a className="btn btn-ghost" href={desk.phoneHref}>Call {desk.phone}</a>
                <a className="btn btn-ghost" href={desk.whatsapp} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
              </div>
            </div>
            <Photo name={poster ? "pre-wedding-poster" : `treat-${id}`} alt={poster ? "Pre-Wedding Smile: a smiling couple in wedding clothes" : treatment.name} mask priority />
          </div>
        </div>
      </section>

      <div className="wrap tp-body">
        <div className="tp-main">
          {sections.map(({ id, section }) => (
            <section className="tp-sec" id={id} key={id}>
              <h2 className="split" data-reveal=""><SplitWords>{sectionHeading(section)}</SplitWords></h2>
              <SectionBody section={section} />
            </section>
          ))}
          <section className="tp-sec" id={`${id}-why`}>
            <h2 className="split" data-reveal=""><SplitWords>Why Choose Our Clinic?</SplitWords></h2>
            <div className="why4" data-reveal="">
              {reasons.map(([title, text]) => (
                <div key={title}><h3>{title}</h3><p>{text}</p></div>
              ))}
            </div>
          </section>
          <section className="tp-sec" id={`${id}-faq`}>
            <h2 className="split" data-reveal=""><SplitWords>Frequently Asked Questions</SplitWords></h2>
            <Faq items={detail.faqs} />
          </section>
          {local[id] && (
            <p data-reveal="">
              Patients come to us for {local[id]} from {areas.map((a, i) => <span key={a.id}>{i > 0 && (i === areas.length - 1 ? " and " : ", ")}<Link className="link" href={`/dentist-near/${a.id}`}>{a.name}</Link></span>)}.
            </p>
          )}
          <p className="tp-book" data-reveal="">
            <b>Book your consultation:</b> {clinics.map((c, i) => <span key={c.id}>{i > 0 && " · "}{c.name.split(",")[0]} <a href={c.phoneHref}>{c.phone}</a></span>)} · Monday to Saturday, 10:00 AM–7:30 PM
          </p>
        </div>
      </div>

      <section className="rel">
        <div className="wrap">
          <h2 className="split" data-reveal=""><SplitWords>Explore more treatments</SplitWords></h2>
          <div className="rel-grid">
            {related.map((r) => (
              <Link className="rc" href={`/treatments/${r.id}`} data-reveal="" key={r.id}>
                <Photo name={`treat-${r.id}`} alt="" sizes="(max-width: 759px) 100vw, 33vw" />
                <div className="txt">
                  <h3>{r.name}<span aria-hidden="true">→</span></h3>
                  <p>{r.short}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
      <PageMotion title={treatment.name} />
      <JsonLd data={faqSchema(detail.faqs)} />
    </main>
  );
}
