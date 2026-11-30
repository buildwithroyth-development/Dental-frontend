import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Crumbs } from "@/components/shared/Crumbs";
import { CtaBand } from "@/components/shared/CtaBand";
import { DoctorPortrait } from "@/components/shared/DoctorPortrait";
import { JsonLd } from "@/components/shared/JsonLd";
import { PageMotion } from "@/components/shared/PageMotion";
import { SplitWords } from "@/components/shared/SplitWords";
import { TeamGrid } from "@/components/shared/TeamGrid";
import { doctorDetails } from "@/lib/content";
import { doctorDescription, doctorSchema, doctorTitle } from "@/lib/seo";
import { doctors } from "@/lib/site";

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

/* every id is prerendered from the list below, so navigation need not be validated as instant */
export const instant = false;

export function generateStaticParams() {
  return doctors.map((d) => ({ id: d.id }));
}

export async function generateMetadata({ params }: PageProps<"/doctors/[id]">): Promise<Metadata> {
  const { id } = await params;
  const doctor = doctors.find((d) => d.id === id);
  if (!doctor) return {};
  return {
    title: doctorTitle(doctor),
    description: doctorDescription(doctor),
  };
}

export default async function DoctorPage({ params }: PageProps<"/doctors/[id]">) {
  const { id } = await params;
  const doctor = doctors.find((d) => d.id === id);
  if (!doctor) notFound();
  const { featured, bio, quals, interests } = doctorDetails[id];

  return (
    <main id="main">
      <section className="dp">
        <div className="wrap dp-grid">
          <aside className="dp-side">
            <div className="fig-big">
              <DoctorPortrait doctor={doctor} sizes="(max-width: 919px) 380px, 440px" priority />
            </div>
            <div className="actions rise" style={delay(120)}>
              <Link className="btn" href="/contact">Book a consultation <span className="arrow" aria-hidden="true">→</span></Link>
            </div>
          </aside>
          <div className="dp-main">
            <Crumbs trail={[["Our doctors", "/doctors"]]} current={doctor.name} />
            <span className="eyebrow rise" style={delay(60)}>{featured ? "Featured doctor" : "Our dental team"}</span>
            <h1 className="split"><SplitWords>{doctor.name}</SplitWords></h1>
            {doctor.role && <p className="role rise" style={delay(130)}>{doctor.role}</p>}
            {bio[0] && <p className="dp-lead rise" style={delay(180)}>{bio[0]}</p>}
            {bio.length > 1 && (
              <div className="dp-more">
                {bio.slice(1).map((text) => <p data-reveal="" key={text}>{text}</p>)}
              </div>
            )}
            {quals && (
              <div className="dp-block">
                <h2 className="split" data-reveal=""><SplitWords>Qualifications &amp; Professional Credentials</SplitWords></h2>
                <ul className="quals">{quals.map((q) => <li data-reveal="" key={q}>{q}</li>)}</ul>
              </div>
            )}
            {interests && (
              <div className="dp-block">
                <h2 className="split" data-reveal=""><SplitWords>Areas of Clinical Interest</SplitWords></h2>
                <ul className="tags">{interests.map((q) => <li data-reveal="" key={q}>{q}</li>)}</ul>
              </div>
            )}
          </div>
        </div>
      </section>
      <section className="team-strip">
        <div className="wrap">
          <h2 className="split" data-reveal=""><SplitWords>Meet the rest of the team</SplitWords></h2>
          <TeamGrid exclude={doctor.id} />
        </div>
      </section>
      <CtaBand />
      <PageMotion />
      <JsonLd data={doctorSchema(doctor)} />
    </main>
  );
}
