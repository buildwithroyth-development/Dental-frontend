import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/shared/CtaBand";
import { Crumbs } from "@/components/shared/Crumbs";
import { Faq } from "@/components/shared/Faq";
import { JsonLd } from "@/components/shared/JsonLd";
import { PageMotion } from "@/components/shared/PageMotion";
import { SplitWords } from "@/components/shared/SplitWords";
import { areas, phrase, speciality } from "@/lib/areas";
import { clinicSchema, faqSchema } from "@/lib/seo";
import { clinics, doctors, faqs, treatments } from "@/lib/site";

/* every area is prerendered from the list below, so navigation need not be validated as instant */
export const instant = false;

export function generateStaticParams() {
  return areas.map((a) => ({ area: a.id }));
}

export async function generateMetadata({ params }: PageProps<"/dentist-near/[area]">): Promise<Metadata> {
  const { area: id } = await params;
  const area = areas.find((a) => a.id === id);
  if (!area) return {};
  const clinic = clinics.find((c) => c.id === area.clinic)!;
  return {
    title: `Best Dentist in ${area.name}, Bangalore | Dr. Bobby Thomas Dental`,
    description: `Best dental clinic near ${area.name}: implants, Invisalign, root canals and laser dentistry at our ${clinic.id === "egl" ? "EGL, Domlur" : "Magrath Road"} clinic. Open Monday to Saturday.`,
  };
}

export default async function AreaPage({ params }: PageProps<"/dentist-near/[area]">) {
  const { area: id } = await params;
  const area = areas.find((a) => a.id === id);
  if (!area) notFound();
  const clinic = clinics.find((c) => c.id === area.clinic)!;
  const other = areas.filter((a) => a.id !== area.id);
  /* two answers particular to the area, then what happens at a first visit */
  const questions: [string, string][] = [
    [`How do I get to your clinic from ${area.name}?`, area.route],
    ["What landmark should I look for?", area.landmark],
    faqs[10],
  ];

  return (
    <main id="main">
      <section className="page-hero">
        <div className="wrap">
          <Crumbs trail={[["Clinics", "/clinics"]]} current={`Dentist near ${area.name}`} />
          <h1 className="split"><SplitWords>{`Best Dentist in ${area.name}, Bangalore`}</SplitWords></h1>
          <p className="lead" data-reveal="">{area.line} Led by Dr. Bobby Thomas (BDS, FICOI), who has more than 30 years of experience, the clinic offers complete dental care under one roof.</p>
          <div className="actions" data-reveal="">
            <Link className="btn" href={`/contact?clinic=${clinic.id}`}>Book a consultation <span className="arrow" aria-hidden="true">→</span></Link>
            <a className="btn btn-ghost" href={clinic.phoneHref}>Call {clinic.phone}</a>
            <a className="btn btn-ghost" href={clinic.map} target="_blank" rel="noopener noreferrer">Directions</a>
          </div>
        </div>
      </section>

      <div className="wrap">
        <section className="row">
          <div className="side">
            <h2 className="split" data-reveal=""><SplitWords>{clinic.name}</SplitWords></h2>
          </div>
          <div className="content">
            <address style={{ fontStyle: "normal" }} data-reveal="">
              <p>{clinic.address}</p>
              <p><a className="link" href={clinic.phoneHref}>{clinic.phone}</a> · Monday to Saturday, 10:00 AM to 7:30 PM · closed on Sundays</p>
              <p>Parking and wheelchair access are available. We suggest booking ahead so we can keep your waiting time short.</p>
            </address>
            <p data-reveal=""><Link className="link" href={`/clinics/${clinic.id}`}>About the {clinic.name} clinic →</Link></p>
          </div>
        </section>

        <section className="row">
          <div className="side">
            <h2 className="split" data-reveal=""><SplitWords>{`Best dental clinic near ${area.name}`}</SplitWords></h2>
          </div>
          <div className="content">
            <p data-reveal="">Looking for the best dentist near {area.name}? Patients from {area.name} come to our {clinic.name} clinic for dental implants, Invisalign, root canal treatment and laser dentistry.</p>
          </div>
        </section>

        <section className="row">
          <div className="side">
            <h2 className="split" data-reveal=""><SplitWords>{`Best dental treatments in ${area.name}`}</SplitWords></h2>
          </div>
          <div className="content">
            <ul className="chips" style={{ listStyle: "none", padding: 0 }} data-reveal="">
              {treatments.map((t) => (
                <li key={t.id}><Link className="chip" href={`/treatments/${t.id}`}>Best {phrase(t)} in {area.name}</Link></li>
              ))}
            </ul>
          </div>
        </section>

        <section className="row">
          <div className="side">
            <h2 className="split" data-reveal=""><SplitWords>{`Best dentists for ${area.name}`}</SplitWords></h2>
          </div>
          <div className="content">
            <ul className="chips" style={{ listStyle: "none", padding: 0 }} data-reveal="">
              {doctors.map((d) => (
                <li key={d.id}><Link className="chip" href={`/doctors/${d.id}`}>Best {speciality[d.id]} in {area.name}: {d.name}</Link></li>
              ))}
            </ul>
          </div>
        </section>

        <section className="row">
          <div className="side">
            <h2 className="split" data-reveal=""><SplitWords>Quick answers</SplitWords></h2>
          </div>
          <div className="content"><Faq items={questions} /></div>
        </section>

        <p className="muted" style={{ textAlign: "center", paddingBottom: "var(--section)" }}>
          Also serving patients from{" "}
          {other.map((a, i) => (
            <span key={a.id}>{i > 0 && (i === other.length - 1 ? " and " : ", ")}<Link className="link" href={`/dentist-near/${a.id}`}>{a.name}</Link></span>
          ))}.
        </p>
      </div>

      <CtaBand />
      <PageMotion title={`Dentist near ${area.name}`} />
      <JsonLd data={clinicSchema(clinic.id)} />
      <JsonLd data={faqSchema(questions)} />
    </main>
  );
}
