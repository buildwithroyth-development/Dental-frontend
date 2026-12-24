import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { TechCards } from "@/components/clinic/TechCards";
import { ClinicMap } from "@/components/shared/ClinicMap";
import { Crumbs } from "@/components/shared/Crumbs";
import { PageMotion } from "@/components/shared/PageMotion";
import { Photo } from "@/components/shared/Photo";
import { SmileArc } from "@/components/shared/SmileArc";
import { SplitWords } from "@/components/shared/SplitWords";
import { clinicDetails, technologies } from "@/lib/content";
import { areas } from "@/lib/areas";
import { clinics, site } from "@/lib/site";
import { JsonLd } from "@/components/shared/JsonLd";
import { clinicSchema } from "@/lib/seo";

/* every id is prerendered from the list below, so navigation need not be validated as instant */
export const instant = false;

export function generateStaticParams() {
  return clinics.map((c) => ({ id: c.id }));
}

export async function generateMetadata({ params }: PageProps<"/clinics/[id]">): Promise<Metadata> {
  const { id } = await params;
  const clinic = clinics.find((c) => c.id === id);
  if (!clinic) return {};
  return {
    title: `Dental Clinic in ${clinic.name} | Dr. Bobby Thomas`,
    description: clinicDetails[id].intro[0],
  };
}

export default async function ClinicPage({ params }: PageProps<"/clinics/[id]">) {
  const { id } = await params;
  const clinic = clinics.find((c) => c.id === id);
  if (!clinic) notFound();
  const other = clinics.find((c) => c.id !== id)!;
  const d = clinicDetails[id];
  const book = `/contact?clinic=${id}`;

  return (
    <main id="main">
      <section className="page-hero">
        <div className="wrap">
          <Crumbs trail={[["Clinics", "/clinics"]]} current={clinic.name} />
          <div className="hero-2">
            <div>
              <span className="eyebrow" data-reveal="">{d.eyebrow}</span>
              <h1 className="split"><SplitWords>{d.heading}</SplitWords></h1>
              <SmileArc />
              {d.intro.map((text) => <p className="lead" data-reveal="" key={text}>{text}</p>)}
              <ul className="chips hero-meta" style={{ listStyle: "none", padding: 0 }} data-reveal="">
                {d.highlights.map((h) => <li className="chip" key={h}>{h}</li>)}
              </ul>
              <div className="actions" data-reveal="">
                <Link className="btn" href={book}>Book a consultation <span className="arrow" aria-hidden="true">→</span></Link>
                <a className="btn btn-ghost" href={clinic.map} target="_blank" rel="noopener noreferrer">Get directions</a>
              </div>
            </div>
            <Photo name={`clinic-${id}`} alt={clinic.label} mask priority />
          </div>
        </div>
      </section>

      <div className="wrap">
        <section className="row">
          <div className="side">
            <span className="eyebrow">A little about our clinic</span>
            <h2 className="split" data-reveal=""><SplitWords>{d.aboutH}</SplitWords></h2>
          </div>
          <div className="content">
            {d.about.map((text) => <p data-reveal="" key={text}>{text}</p>)}
            <div className="keys" style={{ marginTop: "2rem" }}>
              {d.keys.map(([title, text]) => (
                <article className="card" data-reveal="" key={title}>
                  <h3 style={{ marginTop: 0 }}>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="row" style={{ display: "block" }}>
          <div className="section-head split">
            <div>
              <span className="eyebrow">Modern dental technology</span>
              <h2 className="split h2" style={{ fontSize: "var(--step-3)" }} data-reveal=""><SplitWords>{d.techH}</SplitWords></h2>
            </div>
            <div>
              {d.techP.map((text) => <p className="lead" data-reveal="" key={text}>{text}</p>)}
            </div>
          </div>
          <TechCards
            clinic={{ id, word: d.clinicWord }}
            technologies={d.tech.map((key) => ({ key, ...technologies[key] }))}
          />
        </section>

        <section style={{ padding: "clamp(2rem,5vw,4rem) 0 var(--section)" }}>
          <div className="visit-map"><ClinicMap clinic={clinic} /></div>
          <div className="visit-card" data-reveal="scale">
            <div>
              <span className="eyebrow" style={{ color: "inherit" }}>We look forward to welcoming you</span>
              <h2>{d.visitH}</h2>
              {d.visit.map((text) => <p style={{ marginTop: "1rem" }} key={text}>{text}</p>)}
            </div>
            <div className="info">
              <div><b>{site.name}</b><address style={{ fontStyle: "normal", marginTop: ".3rem" }}>{clinic.address}</address></div>
              <div><b>Nearby areas</b><p>{clinic.areas.map((name, i) => {
                const area = areas.find((a) => a.name === name);
                return <span key={name}>{i > 0 && " · "}{area ? <Link href={`/dentist-near/${area.id}`} style={{ color: "inherit" }}>{name}</Link> : name}</span>;
              })}</p></div>
              <div><b>Contact</b><p><a href={clinic.phoneHref} style={{ color: "inherit" }}>{clinic.phone}</a></p></div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: ".6rem" }}>
                <Link className="btn" href={book}>Book a consultation</Link>
                <a className="btn btn-ghost" href={clinic.map} target="_blank" rel="noopener noreferrer">Directions</a>
              </div>
            </div>
          </div>
          <p className="muted" style={{ marginTop: "1.5rem", textAlign: "center" }}>
            Also visit our <Link className="link" href={`/clinics/${other.id}`}>{other.name} clinic</Link>.
          </p>
        </section>
      </div>
      <PageMotion title={clinic.name} />
      <JsonLd data={clinicSchema(id)} />
    </main>
  );
}
