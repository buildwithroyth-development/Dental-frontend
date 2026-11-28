import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Crumbs } from "@/components/shared/Crumbs";
import { CtaBand } from "@/components/shared/CtaBand";
import { PageMotion } from "@/components/shared/PageMotion";
import { Photo } from "@/components/shared/Photo";
import { SplitWords } from "@/components/shared/SplitWords";
import { TechnologyCards } from "@/components/shared/TechnologyCards";
import { SectionBody, sectionHeading, sectionLabel } from "@/components/treatment/SectionBody";
import { Toc } from "@/components/treatment/Toc";
import { clinicDetails } from "@/lib/content";
import { clinics, site } from "@/lib/site";
import { featuredTechnologies } from "@/lib/technology";

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

/* every id is prerendered from the list below, so navigation need not be validated as instant */
export const instant = false;

export function generateStaticParams() {
  return featuredTechnologies.map((t) => ({ id: t.id }));
}

export async function generateMetadata({ params }: PageProps<"/technology/[id]">): Promise<Metadata> {
  const { id } = await params;
  const technology = featuredTechnologies.find((t) => t.id === id);
  if (!technology) return {};
  return {
    title: `${technology.name} | Dr. Bobby Thomas Dental & Implant Centre, Bengaluru`,
    description: technology.summary,
  };
}

export default async function TechnologyPage({ params }: PageProps<"/technology/[id]">) {
  const { id } = await params;
  const technology = featuredTechnologies.find((t) => t.id === id);
  if (!technology) notFound();
  const { credit } = technology;
  const available = clinics.filter((c) => clinicDetails[c.id].tech.includes(technology.clinicKey));
  /* ids carry the technology, because a page left behind can stay in the document */
  const sections = technology.sections.map((section, i) => ({ id: `${id}-${i}`, section }));

  return (
    <main id="main" className="tech-page">
      <section className="tp-hero">
        <div className="wrap">
          <Crumbs current={technology.name} />
          <div className="tp-hero-grid">
            <div>
              <span className="eyebrow rise">{technology.name}</span>
              <h1 className="split"><SplitWords>{technology.heading}</SplitWords></h1>
              {technology.intro.map((text, i) => <p className="lead rise" style={delay(110 + i * 40)} key={text}>{text}</p>)}
              <div className="actions rise" style={delay(220)}>
                <Link className="btn" href="/contact">Book a consultation <span className="arrow" aria-hidden="true">→</span></Link>
                <a className="btn btn-ghost" href={site.phoneHref}>Call {site.phone}</a>
              </div>
            </div>
            <figure className="tech-figure">
              <Photo name={technology.image} alt={technology.alt} mask priority />
              {credit && (
                <figcaption>
                  Representative photograph:{" "}
                  <a href={credit.source} target="_blank" rel="noopener noreferrer">{credit.author}</a>,{" "}
                  <a href={credit.licenseUrl} target="_blank" rel="noopener noreferrer">{credit.license}</a>, cropped
                </figcaption>
              )}
            </figure>
          </div>
        </div>
      </section>

      <div className="wrap tp-body">
        <Toc entries={sections.map(({ id, section }) => ({ id, label: sectionLabel(section) }))} />
        <div className="tp-main">
          {sections.map(({ id, section }) => (
            <section className="tp-sec" id={id} key={id}>
              <h2 className="split" data-reveal=""><SplitWords>{sectionHeading(section)}</SplitWords></h2>
              <SectionBody section={section} />
            </section>
          ))}
          {technology.disclaimer && (
            <p className="disclaimer" data-reveal=""><b>Important disclaimer:</b> {technology.disclaimer}</p>
          )}
          {available.length > 0 && (
            <p className="tech-where" data-reveal="">
              Available at:{" "}
              {available.map((c, i) => (
                <span key={c.id}>
                  {i > 0 && " · "}
                  <Link className="link" href={`/clinics/${c.id}`}>{c.name}</Link>
                </span>
              ))}
            </p>
          )}
        </div>
      </div>

      <section className="rel">
        <div className="wrap">
          <h2 className="split" data-reveal=""><SplitWords>Technology We Use</SplitWords></h2>
          <TechnologyCards exclude={technology.id} />
        </div>
      </section>

      <CtaBand />
      <PageMotion />
    </main>
  );
}
