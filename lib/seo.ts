/* Search-engine data. Page titles, descriptions and keywords live with each page;
   this file holds what is shared: the site address and the structured data. Server only. */
import { doctorDetails } from "./content";
import { clinics, site, type Doctor } from "./site";

/* The public address of the live site. NEXT_PUBLIC_SITE_URL overrides it, for when a custom domain is connected. */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://drbobbythomasbangalore.vercel.app").replace(/\/+$/, "");

export const absolute = (path: string) => (siteUrl ? `${siteUrl}${path === "/" ? "" : path}` : undefined);

/* postal addresses, split into the parts search engines expect */
const addresses: Record<string, { street: string; postalCode?: string }> = {
  egl: { street: "First Floor, Above Pyramid Food Court, EGL Embassy Golf Links, Domlur" },
  magrath: { street: "3rd Floor, Sadat Court, Magrath Road, Opposite Garuda Mall", postalCode: "560025" },
};

/** One clinic as a schema.org Dentist. */
export function clinicSchema(id: string) {
  const clinic = clinics.find((c) => c.id === id)!;
  const { street, postalCode } = addresses[id];
  return {
    "@context": "https://schema.org",
    "@type": "Dentist",
    "@id": absolute(`/clinics/${id}#clinic`),
    name: `${site.name}, ${clinic.name}`,
    url: absolute(`/clinics/${id}`),
    image: absolute(`/opengraph-image.jpg`),
    telephone: clinic.phoneHref.replace("tel:", ""),
    address: {
      "@type": "PostalAddress",
      streetAddress: street,
      addressLocality: "Bengaluru",
      addressRegion: "Karnataka",
      postalCode,
      addressCountry: "IN",
    },
    areaServed: clinic.areas,
    hasMap: clinic.map,
  };
}

/** The site's name, as search results should show it. */
export const websiteSchema = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: site.name,
  url: absolute("/"),
});

/** The doctor's role is shown when the title stays short enough to appear whole in search results. */
export function doctorTitle({ id, name, role }: Doctor) {
  const { seoTitle } = doctorDetails[id];
  if (seoTitle) return seoTitle;
  const withRole = role && `${name} | ${role}`;
  return withRole && withRole.length <= 60 ? withRole : `${name} | Dr. Bobby Thomas Dental, Bengaluru`;
}

/** A search-result summary built only from what the clinic has supplied about the doctor. */
export function doctorDescription({ id, name, role }: Doctor) {
  const { meta } = doctorDetails[id];
  if (meta) return meta;
  const quals = doctorDetails[id].quals?.slice(0, 2).join(", ");
  const intro = `${[name, role].filter(Boolean).join(", ")} at ${site.name}, Bengaluru.`;
  return quals ? `${intro} ${quals}.` : intro;
}

/** One doctor as a schema.org Person. */
export const doctorSchema = ({ id, name, role }: Doctor) => ({
  "@context": "https://schema.org",
  "@type": "Person",
  name,
  jobTitle: role,
  url: absolute(`/doctors/${id}`),
  worksFor: { "@type": "Organization", name: site.name, url: absolute("/") },
});

export const faqSchema = (items: [question: string, answer: string][]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items.map(([question, answer]) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  })),
});
