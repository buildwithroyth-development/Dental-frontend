import { Hero } from "@/components/home/Hero";
import { Figures } from "@/components/home/Figures";
import { ClinicWall } from "@/components/home/ClinicWall";
import { Marquee } from "@/components/home/Marquee";
import { About } from "@/components/home/About";
import { PreWedding } from "@/components/home/PreWedding";
import { Treatments } from "@/components/home/Treatments";
import { Doctors } from "@/components/home/Doctors";
import { WhyUs } from "@/components/home/WhyUs";
import { Technology } from "@/components/home/Technology";
import { Safety } from "@/components/home/Safety";
import { Gallery } from "@/components/home/Gallery";
import { Reviews } from "@/components/home/Reviews";
import { Locations } from "@/components/home/Locations";
import { FaqSection } from "@/components/home/FaqSection";
import { FinalCta } from "@/components/home/FinalCta";
import { HomeMotion } from "@/components/home/HomeMotion";
import { JsonLd } from "@/components/shared/JsonLd";
import { clinicSchema, faqSchema, siteUrl, websiteSchema } from "@/lib/seo";
import { clinics, faqs } from "@/lib/site";

/* Sections follow the content document, in order. */
export default function Home() {
  return (
    <main id="main" data-page="home">
      <Hero />
      <Marquee />
      <Figures />
      <About />
      <PreWedding />
      <Treatments />
      <Doctors />
      <WhyUs />
      <Technology />
      <ClinicWall />
      <Safety />
      <Gallery />
      <Reviews />
      <Locations />
      <FaqSection />
      <FinalCta />
      <HomeMotion />
      {siteUrl && <JsonLd data={websiteSchema()} />}
      {clinics.map((c) => <JsonLd data={clinicSchema(c.id)} key={c.id} />)}
      <JsonLd data={faqSchema(faqs)} />
    </main>
  );
}
