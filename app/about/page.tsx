import { Fragment, type CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { AboutMotion } from "@/components/about/AboutMotion";
import { TourVideo } from "@/components/about/TourVideo";
import { Crumbs } from "@/components/shared/Crumbs";
import { CtaBand } from "@/components/shared/CtaBand";
import { DoctorPortrait } from "@/components/shared/DoctorPortrait";
import { Photo } from "@/components/shared/Photo";
import { Shapes } from "@/components/shared/Shapes";
import { SplitWords } from "@/components/shared/SplitWords";
import { doctors } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Dr. Bobby Thomas Dental & Implant Centre | Bengaluru",
  description:
    "Learn about Dr. Bobby Thomas Dental & Implant Centre in Bengaluru, our approach to conservative dentistry, experienced dental team and comprehensive dental services.",
};

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

/* The philosophy sentence, in parts; the emphasised parts are set in the serif italic */
const philosophy: [text: string, emphasis?: boolean][] = [
  ["Our philosophy is simple:"],
  ["preserve what is healthy,", true],
  ["treat what needs attention", true],
  ["and"],
  ["protect the results", true],
  ["through appropriate follow-up care."],
];

/* One span per word, so each can fill in with the scroll */
const words = (text: string) =>
  text.split(" ").map((word, i) => (
    <Fragment key={i}>
      {i > 0 && " "}
      <span className="sw">{word}</span>
    </Fragment>
  ));

const photographs: [image: string, shape: "tall" | "wide", alt: string][] = [
  ["clinic/reception", "wide", "Reception at Dr. Bobby Thomas Dental Clinic"],
  ["clinic/treatment-room", "tall", "A treatment room at the clinic"],
  ["clinic/dr-bobby-award", "tall", "Dr. Bobby Thomas and a colleague holding an award at the clinic reception"],
  ["clinic/waiting-scano", "wide", "Waiting area with the Scano Air screening kiosk"],
  ["clinic/dentist-at-work-2", "tall", "A dentist treating a patient at the clinic"],
  ["clinic/waiting-chairs", "tall", "Waiting area with two yellow chairs"],
  ["clinic/lounge", "tall", "Patient lounge with a table and chairs"],
  ["clinic/dentist-at-work-1", "tall", "A dentist treating a patient with magnifying loupes"],
  ["clinic/waiting-hall", "tall", "Waiting hall"],
  ["clinic/patient-education", "tall", "Patient education area with the clinic's name on the wall"],
  ["clinic/patient-education-room", "tall", "Patient education room with two seats"],
];

const oralHealth = ["Teeth", "Gums", "Bone structure", "Bite", "Jaw joints", "Teeth", "Gums"];

export default function AboutPage() {
  return (
    <main id="main" className="about">
      <section className="ab-hero" data-tone="cream" aria-labelledby="ab-h1">
        <Shapes name="aboutHero" />
        <div className="wrap ab-hero-in">
          <Crumbs current="About us" />
          <span className="eyebrow ab-in" style={delay(100)}>About us</span>
          <h1 id="ab-h1" className="ab-title">
            <span className="ln"><span>A Commitment to</span></span>{" "}
            <span className="ln"><span className="em">Better Dental Care.</span></span>
          </h1>
          <div className="ab-hero-foot">
            <div className="ab-hero-text">
              <p className="lead ab-in" style={delay(700)}>At Dr. Bobby Thomas Dental &amp; Implant Centre, we believe that dentistry should be focused on understanding patients, preserving natural teeth and delivering appropriate treatment.</p>
            </div>
            <div className="ab-stat ab-in" style={delay(950)}>
              <b><span data-count="30">30</span>+</b>
              <span>Years of Advanced Dentistry</span>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story is draft copy (the content document has no text for it) and needs the clinic's approval. */}
      <section className="ab-approach ab-story" data-tone="cream" aria-labelledby="st-h">
        <Shapes name="aboutStory" />
        <div className="wrap ab-approach-grid">
          <div>
            <span className="eyebrow" data-reveal="">Our story</span>
            <h2 id="st-h" className="split h2" data-reveal="" style={{ marginTop: "1rem" }}>
              <SplitWords>Built on Listening, <span className="em">Guided by Experience.</span></SplitWords>
            </h2>
          </div>
          <div>
            <p className="lead" data-reveal="">For more than 30 years, Dr. Bobby Thomas has practised dentistry with one question at the centre of every consultation: how can this patient keep their natural teeth healthy for longer?</p>
            <p data-reveal="">Today the centre welcomes patients at two clinics in Bengaluru, EGL, Domlur and Magrath Road opposite Garuda Mall. Experienced doctors and modern technology, including laser dentistry and digital dental scanning, support care that is personalised, clearly explained and comfortable.</p>
          </div>
        </div>
      </section>

      <section className="ab-philo" data-tone="linen" aria-labelledby="ph-h">
        <Shapes name="aboutPhilosophy" />
        <div className="wrap">
          <h2 id="ph-h" className="split ab-kicker" data-reveal=""><SplitWords>Our Philosophy</SplitWords></h2>
          <p className="ab-statement">
            {philosophy.map(([text, emphasis], i) => (
              <Fragment key={text}>
                {i > 0 && " "}
                {emphasis ? <span className="em">{words(text)}</span> : words(text)}
              </Fragment>
            ))}
          </p>
        </div>
      </section>

      <section className="ab-founder" data-tone="cream" aria-labelledby="fo-h">
        <Shapes name="aboutFounder" />
        <div className="wrap">
          <h2 id="fo-h" className="split ab-kicker" data-reveal=""><SplitWords>Meet Our Founder</SplitWords></h2>
          <p className="ab-name">
            <span className="ln"><span>Dr. Bobby</span></span>{" "}
            <span className="ln"><span>Thomas.</span></span>
          </p>
          <div className="ab-founder-grid">
            <figure className="ab-award" data-reveal="">
              <Photo name="clinic/founder-reception" alt="Two people standing at the reception below the Dr. Bobby Thomas clinic sign" uncover sizes="(max-width: 899px) 100vw, 420px" />
              <figcaption className="ab-role">Dentist &amp; Implantologist</figcaption>
            </figure>
            <div className="ab-founder-text">
              <p className="lead" data-reveal="">Dr. Bobby Thomas is an experienced dental professional with over 30 years of advanced dentistry, dedicated to providing comprehensive dental care with an emphasis on preserving natural teeth and restoring healthy smiles.</p>
              <ul className="ab-quals">
                {["Bachelor of Dental Surgery (BDS)", "Fellow, International Congress of Oral Implantologists (FICOI)", "Implantology Fellowship, New York University"].map((q, i) => (
                  <li style={delay(i * 110)} key={q}>{q}</li>
                ))}
              </ul>
              <p data-reveal=""><Link className="link" href="/doctors/bobby-thomas">Read the full profile →</Link></p>
            </div>
          </div>
        </div>
      </section>

      <section className="ab-approach" data-tone="linen" aria-labelledby="ap-h">
        <Shapes name="aboutApproach" />
        <div className="wrap ab-approach-grid">
          <h2 id="ap-h" className="split h2" data-reveal=""><SplitWords>Our Approach to <span className="em">Conservative Dentistry.</span></SplitWords></h2>
          <div>
            <p className="lead" data-reveal="">Our approach is centred on understanding your complete oral health, including your teeth, gums, bone structure, bite and jaw joints, before recommending a treatment plan.</p>
          </div>
        </div>
        {/* the five parts of oral health the paragraph names glide sideways with the scroll */}
        <div className="ab-glide" aria-hidden="true">
          <p className="ab-glide-row">
            {oralHealth.map((part, i) => (
              <Fragment key={i}>
                {i > 0 && <i />}
                <span>{part}</span>
              </Fragment>
            ))}
          </p>
        </div>
      </section>

      <section className="ab-gallery" data-tone="cream" aria-labelledby="fa-h">
        <Shapes name="aboutGallery" />
        <div className="wrap ab-gallery-head">
          <div>
            <span className="eyebrow" data-reveal="">WE LOOK FORWARD TO WELCOMING YOU</span>
            <h2 id="fa-h" className="split h2" data-reveal=""><SplitWords>Our Clinic and <span className="em">Facilities.</span></SplitWords></h2>
          </div>
          <p className="ab-count" aria-hidden="true"><b>01</b> / <span>{photographs.length + 1}</span></p>
        </div>
        <div className="ab-track-wrap">
          <ul className="ab-track" aria-label="Photographs of the clinic">
            <li className="g-item g-tall"><TourVideo /></li>
            {photographs.map(([image, shape, alt]) => (
              <li className={`g-item g-${shape}`} key={image}>
                <Photo name={image} alt={alt} sizes="(max-width: 760px) 90vw, 700px" />
              </li>
            ))}
          </ul>
          <div className="ab-progress" aria-hidden="true"><i /></div>
        </div>
        <div className="wrap ab-branches">
          <Link className="ab-branch" href="/clinics/egl" data-reveal="">
            <span className="num">EGL</span>
            <h3>EGL, Domlur</h3>
            <p>Laser Dentistry · Digital Dental Scanning · Scano Air AI-Assisted Oral Screening</p>
            <span className="go" aria-hidden="true">→</span>
          </Link>
          <Link className="ab-branch" href="/clinics/magrath" data-reveal="">
            <span className="num">Magrath Road</span>
            <h3>Opp. Garuda Mall</h3>
            <p>Laser Dentistry · Digital Dental Scanning · Dental Microscope Technology</p>
            <span className="go" aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <section className="ab-team" data-tone="linen" aria-labelledby="tm-h">
        <Shapes name="aboutTeam" />
        <div className="wrap">
          <div className="section-head split">
            <div>
              <span className="eyebrow" data-reveal="">THE PEOPLE BEHIND YOUR SMILE</span>
              <h2 id="tm-h" className="split h2" data-reveal=""><SplitWords>Meet Our <span className="em">Dental Team.</span></SplitWords></h2>
            </div>
            <p className="lead" data-reveal="">Our dental team brings together clinical experience and different areas of dental expertise to help patients receive appropriate care for their individual needs.</p>
          </div>
          <ul className="ab-people">
            {doctors.map((d, i) => (
              <li style={delay(i * 70)} key={d.id}>
                <Link href={`/doctors/${d.id}`}>
                  <span className="face"><DoctorPortrait doctor={d} sizes="140px" /></span>
                  <b>{d.name}</b>
                  <span className="r">{d.role ?? d.profession}</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="ab-people-more" data-reveal=""><Link className="link" href="/doctors">Meet our doctors →</Link></p>
        </div>
      </section>

      <CtaBand />
      <AboutMotion />
    </main>
  );
}
