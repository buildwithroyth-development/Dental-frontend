/* The "Technology We Use" section and its pages. Server only. */
import { technologies, type Pair, type Section } from "./content";

type Credit = { author: string; source: string; license: string; licenseUrl: string };

export type FeaturedTechnology = {
  id: string;
  /** The key used in each clinic's technology list. */
  clinicKey: string;
  name: string;
  summary: string;
  heading: string;
  intro: string[];
  sections: Section[];
  disclaimer?: string;
  /** Path under public/images, without the extension. */
  image: string;
  alt: string;
  /** Set for openly licensed stand-in photographs, which must be credited. */
  credit?: Credit;
};

/* Scano Air and the microscope use the copy already shown on the clinic pages. */
function fromClinicCopy(key: "scano" | "microscope", clinicWord: string) {
  const t = technologies[key];
  const sections: Section[] = [];
  if (t.steps) sections.push({ type: "steps", h: t.steps[0], items: t.steps[1] });
  t.lists?.forEach(([h, items]) => sections.push({ type: "list", style: "check", h, items }));
  return {
    clinicKey: key,
    name: t.name,
    summary: t.card,
    heading: t.heading,
    intro: t.p.map((text) => text.replace("{clinic}", clinicWord)),
    sections,
    disclaimer: t.disclaimer,
  };
}

const scannerSteps: Pair[] = [
  ["Digital Scanning", "Your dentist gently moves the handheld scanner inside your mouth to capture images of your teeth and surrounding oral structures."],
  ["Image Processing", "The scanner combines the captured images to create a detailed digital representation of your teeth."],
  ["3D Digital Model", "A 3D digital model is generated, allowing your dentist to view your teeth from different angles and examine specific details."],
  ["Treatment Planning", "Your dentist reviews the digital scan and uses the information to support diagnosis, treatment planning and monitoring where appropriate."],
];

export const featuredTechnologies: FeaturedTechnology[] = [
  {
    id: "oral-scanner",
    clinicKey: "scan",
    name: "Oral Scanner",
    summary: "An advanced digital scanning technology that captures detailed images of your teeth and oral structures without the need for traditional physical impressions.",
    heading: "Know Your Teeth. See Every Detail.",
    intro: [
      "An oral scanner is an advanced digital scanning technology that captures detailed images of your teeth and oral structures without the need for traditional physical impressions.",
      "Using a small handheld scanning device, it creates a digital 3D representation of your teeth, helping your dentist examine your oral structures and plan suitable dental treatments.",
      "The digital scan can support treatment planning for procedures such as crowns, bridges, orthodontics and other restorative dental treatments.",
    ],
    sections: [
      { type: "steps", h: "How an Oral Scanner Works", items: scannerSteps },
      {
        type: "list",
        style: "check",
        h: "Key Benefits",
        items: [
          "Comfortable digital scanning without traditional impression materials.",
          "Detailed 3D images of your teeth and oral structures.",
          "Real-time visualisation during the scanning process.",
          "Helps support accurate restorative and orthodontic treatment planning.",
          "Digital records that can be stored and referred to during future visits.",
          "Improves communication between the dentist and patient.",
        ],
      },
    ],
    disclaimer: "An oral scanner captures digital images of your teeth and oral structures. It does not independently diagnose dental conditions. The scan must be interpreted by a qualified dentist alongside a clinical examination and any other necessary investigations.",
    image: "tech/oral-scanner",
    alt: "A handheld intraoral scanner resting in its cradle",
    credit: {
      author: "Викидим",
      source: "https://commons.wikimedia.org/wiki/File:Dentsply_Sirona_Primescan_intraoral_scanner_01.jpg",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
    },
  },
  {
    id: "scano-air",
    ...fromClinicCopy("scano", "EGL"),
    image: "clinic/waiting-scano",
    alt: "The Scano Air screening kiosk in the clinic's waiting area",
  },
  {
    id: "dental-microscope",
    ...fromClinicCopy("microscope", "Garuda Mall"),
    image: "tech/dental-microscope",
    alt: "A dental operating microscope in a treatment room",
    credit: {
      author: "Endodontist NYC",
      source: "https://commons.wikimedia.org/wiki/File:Endodontics_microscope.jpg",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    },
  },
];
