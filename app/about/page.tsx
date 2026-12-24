import { Fragment, type CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { AboutMotion } from "@/components/about/AboutMotion";
import { TourVideo } from "@/components/about/TourVideo";
import { Crumbs } from "@/components/shared/Crumbs";
import { CtaBand } from "@/components/shared/CtaBand";
import { DoctorPortrait } from "@/components/shared/DoctorPortrait";
import { Photo } from "@/components/shared/Photo";
import { Technology } from "@/components/home/Technology";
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
  ["Preserve More.", true],
  ["Treat Less.", true],
  ["Care Better."],
];

const beliefs: [string, string][] = [
  ["Listen Before Treating", "Understand the person, not just the dental problem."],
  ["Preserve Before Replacing", "Give natural teeth every reasonable opportunity to survive."],
  ["Treat the Cause", "Identify why a problem occurred, not just what needs fixing."],
  ["Minimally Invasive Dentistry", "Preserve healthy tooth structure and avoid unnecessary treatment."],
  ["Function Before Aesthetics", "Create healthy, comfortable and balanced smiles."],
  ["Prevention Before Repair", "Protect natural teeth for the long term."],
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

      <section className="ab-approach ab-story" id="mission" data-tone="cream" aria-labelledby="st-h">
        <Shapes name="aboutStory" />
        <div className="wrap ab-approach-grid">
          <div>
            <span className="eyebrow" data-reveal="">My mission</span>
            <h2 id="st-h" className="split h2" data-reveal="" style={{ marginTop: "1rem" }}>
              <SplitWords>Dentistry begins with <span className="em">listening, understanding and preserving.</span></SplitWords>
            </h2>
          </div>
          <div>
            <h3 className="mission-sub" data-reveal="">My philosophy of care</h3>
            <p className="lead" data-reveal="">For me, dentistry is not just about treating teeth. It is about listening to people, understanding their concerns and finding the best possible solution for each individual.</p>
            <p data-reveal="">With over 30 years of experience, my approach has always been guided by one principle: preserve natural teeth wherever possible and do only what is necessary.</p>
            <p data-reveal="">I believe every tooth deserves a chance, even when it is in its last innings. I make every reasonable effort to save and restore natural teeth before considering replacement.</p>
            <p data-reveal="">I believe in minimally invasive, conservative dentistry, avoiding unnecessary root canals, extractions and extensive procedures whenever a predictable alternative exists.</p>
            <h3 className="mission-sub" data-reveal="">Function first. Aesthetics follows.</h3>
            <p data-reveal="">I look beyond individual teeth to understand the complete oral system: teeth, gums, jaw joints, muscles and bite.</p>
            <p data-reveal="">I believe in finding and treating the cause of a problem rather than simply correcting its effects. A healthy, balanced and well-functioning mouth is the foundation of a beautiful smile.</p>
            <p data-reveal="">For me, aesthetics should be the natural outcome of good function and oral health, never at their expense.</p>
          </div>
        </div>
        <div className="wrap mission-more">
          <h3 className="mission-sub" data-reveal="">What I believe in</h3>
          <ul className="mission-beliefs">
            {beliefs.map(([title, text], i) => (
              <li data-reveal="" style={delay(i * 60)} key={title}><b>{title}</b><span>{text}</span></li>
            ))}
          </ul>
          <div className="mission-promise" data-reveal="">
          <h3 className="mission-sub" >My promise to you</h3>
          <p className="lead" >I want you to feel heard, understood and confident about every treatment decision.</p>
          <p >My goal is simple: to preserve what is natural, restore what is necessary and help you maintain a healthy, comfortable and confident smile for years to come.</p>
          <p className="mission-sign" ><b>Dr. Bobby Thomas</b><span>Founder &amp; Chief Dental Surgeon, Dr. Bobby Thomas Dental &amp; Implant Centre</span></p>
          </div>
        </div>
      </section>

      <section className="ab-philo" data-tone="linen" aria-labelledby="ph-h">
        <Shapes name="aboutPhilosophy" />
        <div className="wrap">
          <h2 id="ph-h" className="split ab-kicker" data-reveal=""><SplitWords>Our Promise</SplitWords></h2>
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
              <figcaption className="ab-role">Founder &amp; Chief Dental Surgeon</figcaption>
            </figure>
            <div className="ab-founder-text">
              <p className="lead" data-reveal="">Dr. Bobby Thomas (BDS, FICOI, New York University) brings over 30 years of experience in advanced dentistry, supported by specialised training and professional fellowships.</p>
              <h3 className="ab-quals-h" data-reveal="">Professional Qualifications &amp; Advanced Training</h3>
              <ul className="ab-quals">
                {["Fellowship in Implantology, FICOI, New York University", "Fellowship training in Lasers and Facial Aesthetics", "Advanced training in Full Mouth Implant Rehabilitation and Immediate Prosthetics", "Fellowship training in Veneers and Smile Rehabilitation", "Certification in TMJ and Splint Therapy", "30+ Years of Advanced Dentistry"].map((q, i) => (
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

      <Technology />

      <CtaBand />
      <AboutMotion />
    </main>
  );
}
