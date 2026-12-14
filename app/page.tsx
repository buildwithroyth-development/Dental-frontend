import { Opener } from "@/components/shared/Opener";
import { Hero } from "@/components/home/Hero";
import { Treatments } from "@/components/home/Treatments";
import { PreWedding } from "@/components/home/PreWedding";
import { ClinicShowcase } from "@/components/home/ClinicShowcase";
import { Safety } from "@/components/home/Safety";
import { Doctors } from "@/components/home/Doctors";
import { Gallery } from "@/components/home/Gallery";
import { Reviews } from "@/components/home/Reviews";
import { Locations } from "@/components/home/Locations";
import { LocalCare } from "@/components/home/LocalCare";
import { FinalCta } from "@/components/home/FinalCta";
import { HomeMotion } from "@/components/home/HomeMotion";
import { JsonLd } from "@/components/shared/JsonLd";
import { clinicSchema, siteUrl, websiteSchema } from "@/lib/seo";
import { clinics } from "@/lib/site";

/* A landing page told in scenes (components/home/motion/cinema.ts). */
export default function Home() {
  return (
    <main id="main" data-page="home">
      <Opener />
      <Hero />
      <Treatments />
      <PreWedding />
      <Doctors />
      <ClinicShowcase />
      <Safety />
      <Gallery />
      <Reviews />
      <Locations />
      <LocalCare />
      <FinalCta />
      <HomeMotion />
      {siteUrl && <JsonLd data={websiteSchema()} />}
      {clinics.map((c) => <JsonLd data={clinicSchema(c.id)} key={c.id} />)}
    </main>
  );
}
