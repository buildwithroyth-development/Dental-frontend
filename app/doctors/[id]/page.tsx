import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Crumbs } from "@/components/shared/Crumbs";
import { CtaBand } from "@/components/shared/CtaBand";
import { DoctorPortrait } from "@/components/shared/DoctorPortrait";
import { Faq } from "@/components/shared/Faq";
import { JsonLd } from "@/components/shared/JsonLd";
import { PageMotion } from "@/components/shared/PageMotion";
import { SplitWords } from "@/components/shared/SplitWords";
import { TeamGrid } from "@/components/shared/TeamGrid";
import { areas, speciality } from "@/lib/areas";
import { doctorDetails } from "@/lib/content";
import { doctorDescription, doctorSchema, doctorTitle, faqSchema } from "@/lib/seo";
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
  const { bio, quals, interests, heading, line, faqs } = doctorDetails[id];

  /* the heading already names the speciality, so the line under it starts at the degrees */
  const subline = heading && line ? line.split(" · ").slice(1).join(" · ") : (line ?? doctor.role);

  return (
    <main id="main">
      <section className="dp">
        <div className="wrap dp-grid">
          <figure className="dp-photo rise">
            <DoctorPortrait doctor={doctor} sizes="(max-width: 919px) 420px, 480px" priority />
          </figure>
          <div className="dp-main">
            <Crumbs trail={[["Our doctors", "/doctors"]]} current={doctor.name} />
            <h1 className={heading ? "split long" : "split"}><SplitWords>{heading ?? doctor.name}</SplitWords></h1>
            {subline && <p className="role rise" style={delay(130)}>{subline}</p>}
            <div className="actions rise" style={delay(150)}>
              <Link className="btn" href="/contact">Book a consultation <span className="arrow" aria-hidden="true">→</span></Link>
            </div>
            {bio[0] && <p className="dp-lead rise" style={delay(180)}>{bio[0]}</p>}
            {bio.length > 1 && (
              <div className="dp-more">
                {bio.slice(1).map((text) => <p data-reveal="" key={text}>{text}</p>)}
              </div>
            )}
          </div>
        </div>
        {(quals || interests || faqs) && (
          <div className="wrap dp-detail">
            {quals && (
              <div className="dp-block">
                <h2 className="split" data-reveal=""><SplitWords>Qualifications &amp; Professional Credentials</SplitWords></h2>
                <ul className="quals">{quals.map((q) => <li data-reveal="" key={q}>{q}</li>)}</ul>
              </div>
            )}
            {interests && (
              <div className="dp-block dp-exp">
                <h2 className="split" data-reveal=""><SplitWords>{faqs ? "Areas of expertise" : "Areas of Clinical Interest"}</SplitWords></h2>
                <ul data-reveal="fade">{interests.map((q, i) => <li style={{ "--n": i } as CSSProperties} key={q}>{q}</li>)}</ul>
              </div>
            )}
            {faqs && (
              <div className="dp-block">
                <h2 className="split" data-reveal=""><SplitWords>Frequently asked questions</SplitWords></h2>
                <Faq items={faqs} />
              </div>
            )}
          </div>
        )}
      </section>
      <section className="dp-areas">
        <div className="wrap">
          <h2 className="split" data-reveal=""><SplitWords>{`Best ${speciality[id]} in Bangalore`}</SplitWords></h2>
          <p data-reveal="">Looking for the best {speciality[id]} near you? {doctor.name} is part of our team at EGL, Domlur and Magrath Road. Patients come to us from {areas.map((a, i) => <span key={a.id}>{i > 0 && (i === areas.length - 1 ? " and " : ", ")}<Link className="link" href={`/dentist-near/${a.id}`}>{a.name}</Link></span>)}.</p>
        </div>
      </section>
      <section className="team-strip">
        <div className="wrap">
          <h2 className="split" data-reveal=""><SplitWords>Meet the rest of the team</SplitWords></h2>
          <TeamGrid exclude={doctor.id} />
        </div>
      </section>
      <CtaBand />
      <PageMotion title={doctor.name} />
      <JsonLd data={doctorSchema(doctor)} />
      {faqs && <JsonLd data={faqSchema(faqs)} />}
    </main>
  );
}
