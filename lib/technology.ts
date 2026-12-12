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
function fromClinicCopy(key: "scano" | "microscope" | "laser", clinicWord: string) {
  const t = technologies[key];
  const sections: Section[] = [];
  if (t.steps) sections.push({ type: "steps", h: t.steps[0], items: t.steps[1] });
  t.lists?.forEach(([h, items]) => sections.push({ type: "list", style: "check", h, items }));
  return {
    clinicKey: key,
    name: t.name,
    summary: t.card,
    heading: t.heading,
    intro: t.p.map((text) => text.replace("our {clinic} clinic", clinicWord === "our" ? "our clinics" : `our ${clinicWord} clinic`).replace("{clinic}", clinicWord)),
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
    image: "tech/scano-air",
    alt: "The Scano Air screening kiosk in the clinic's waiting area",
  },
  {
    id: "dental-microscope",
    ...fromClinicCopy("microscope", "Garuda Mall"),
    image: "tech/dental-microscope",
    alt: "The Labomed dental operating microscope in a treatment room",
  },
  {
    id: "dental-laser",
    ...fromClinicCopy("laser", "our"),
    image: "tech/laser",
    alt: "The dental and aesthetic laser unit with its handpiece on a treatment tray",
  },
  {
    id: "ai-xray",
    clinicKey: "airay",
    name: "AI-Assisted X-ray",
    summary: "A handheld digital X-ray that captures dental images quickly, helping your dentist assess teeth and supporting bone.",
    heading: "Clear Images. Quick Answers.",
    intro: [
      "A handheld digital dental X-ray captures images of your teeth and the surrounding bone, helping your dentist assess areas that cannot be seen during a visual examination.",
      "Images are available on screen within moments, so your dentist can review them with you and explain what they show.",
    ],
    sections: [
      { type: "list", style: "check", h: "How It May Be Used", items: [
        "Checking teeth for decay between and beneath the surface.",
        "Reviewing the roots of teeth and the bone around them.",
        "Supporting root canal, implant and other treatment planning, where clinically appropriate.",
      ] },
      { type: "list", style: "check", h: "Key Considerations", items: [
        "X-rays are advised only when your dentist considers them necessary for your care.",
        "Images are interpreted by a qualified dentist alongside a clinical examination.",
        "Your dentist will explain whether an X-ray is needed and what it shows.",
      ] },
    ],
    disclaimer: "A dental X-ray is an investigation, not a diagnosis. Findings must be interpreted by a qualified dentist alongside your clinical examination.",
    image: "tech/ai-xray",
    alt: "A handheld dental X-ray unit resting on a tray in a treatment room",
  },
  {
    id: "cbct-opg",
    clinicKey: "cbct",
    name: "Advanced CBCT & OPG",
    summary: "Panoramic and 3D imaging of the teeth, jaws and surrounding structures, to support assessment and treatment planning.",
    heading: "The Full Picture of Your Teeth and Jaws.",
    intro: [
      "An OPG is a panoramic X-ray that shows all of your teeth and both jaws in a single image. CBCT, or cone beam computed tomography, builds a three-dimensional view of the teeth, jaw bones and surrounding structures.",
      "Together they help your dentist assess your mouth in more detail and plan treatment with greater information.",
    ],
    sections: [
      { type: "list", style: "check", h: "How It May Be Used", items: [
        "A panoramic overview of teeth, jaws and joints with an OPG.",
        "Detailed 3D assessment of bone and anatomy before procedures such as dental implants, where clinically appropriate.",
        "Reviewing wisdom teeth, roots and other structures that need a closer look.",
      ] },
      { type: "list", style: "check", h: "Key Considerations", items: [
        "These scans are advised only when your dentist considers them necessary.",
        "The scan is taken while you stand or sit still for a short time.",
        "Your dentist will explain the findings and how they affect your treatment options.",
      ] },
    ],
    disclaimer: "A scan supports your dentist's assessment and does not diagnose a condition on its own. It must be interpreted by a qualified dentist alongside a clinical examination.",
    image: "tech/cbct-opg",
    alt: "A panoramic and cone beam CT X-ray unit in a clinic room",
  },
];
