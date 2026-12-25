/* The "Technology We Use" section and its pages. Server only. */
import { technologies, type Pair, type Section } from "./content";

type Credit = { author: string; source: string; license: string; licenseUrl: string };

export type FeaturedTechnology = {
  id: string;
  /** The key used in each clinic's technology list. */
  clinicKey: string;
  name: string;
  summary: string;
  /** Small label shown on the card and above the heading. */
  tag?: string;
  /** Line under the page heading. */
  subtitle?: string;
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
    name: "CBCT & OPG Imaging",
    summary: "Three-dimensional CBCT scans and panoramic OPG X-rays for precise diagnosis and safer treatment planning.",
    tag: "Precision Diagnostics",
    subtitle: "Advanced Three-Dimensional Dental Diagnostics",
    heading: "See More. Plan Better. Treat with Precision.",
    intro: [
      "At Dr Bobby Thomas Dental & Implant Centre, accurate diagnosis is the foundation of every successful treatment.",
      "Our clinic uses CBCT (Cone Beam Computed Tomography) imaging, an advanced 3D imaging technology that captures detailed images of the teeth, jawbone, nerves, sinuses and surrounding structures in a single scan.",
      "A conventional dental X-ray shows a flat, two-dimensional image. CBCT shows these structures in three dimensions, so the dentist can view them from different angles and assess bone height, width and density more accurately before treatment.",
    ],
    sections: [
      { type: "steps", h: "How CBCT Imaging Works", items: [
        ["Patient Positioning", "You stand or sit comfortably while your head is gently positioned to keep it still during the scan."],
        ["Quick Rotational Scan", "The CBCT unit rotates around your head once, capturing a series of images in a short, painless scan that usually takes less than a minute."],
        ["3D Image Reconstruction", "Specialised software combines the images into a detailed three-dimensional view of the teeth, jaws and surrounding structures."],
        ["Clinical Assessment", "The dentist examines the 3D images from different angles and in cross-sections to assess the area that needs treatment."],
        ["Treatment Planning", "The findings guide a personalised treatment plan, and we explain them to you on screen in our patient education room."],
      ] },
      { type: "text", h: "OPG: The Panoramic X-ray", p: [
        "An OPG (orthopantomogram) is a single two-dimensional X-ray that shows all your teeth, both jaws and the jaw joints in one wide image. The unit moves around your head while you stay still, and the scan takes only a few seconds.",
        "It gives a useful overview for checking wisdom teeth and unerupted teeth, planning braces or aligners, and looking at bone levels around the teeth. It uses less radiation than a typical CBCT scan. When your dentist needs to see depth, such as before an implant, a CBCT scan is advised instead.",
      ] },
      { type: "list", style: "check", h: "Where CBCT Helps", items: [
        "Dental implants: measuring bone and planning the safest implant position.",
        "Wisdom tooth removal: checking how close the roots are to nerves and sinuses.",
        "Complex root canals: finding extra canals, unusual anatomy and hidden infection.",
        "Bone grafting and sinus lift: assessing bone volume before treatment.",
        "TMJ and jaw assessment: viewing the jaw joints and surrounding bone.",
        "Orthodontic and dentofacial planning: assessing jaw position, impacted teeth and growth.",
      ] },
      { type: "list", style: "check", h: "Key Benefits", items: [
        "Detailed 3D views of the teeth, jaws and surrounding structures.",
        "More accurate assessment of bone height, width and density.",
        "Helps identify the position of nerves, sinuses and other important structures.",
        "Supports safer, more precise implant and surgical planning.",
        "Can reveal problems not visible on standard two-dimensional X-rays.",
        "Quick, painless and non-invasive scan.",
        "Typically uses a lower radiation dose than a conventional medical CT scan.",
        "Helps you understand your treatment through clear visual explanations.",
      ] },
      { type: "text", h: "Safety and Radiation", p: [
        "CBCT scans are taken only when clinically needed, to support diagnosis and treatment planning. Scan settings are selected for the area being examined, in line with radiation safety principles. Please tell us if you are pregnant or might be, before any imaging.",
      ] },
      { type: "text", h: "Our Commitment to Precise Care", p: [
        "We believe good treatment begins with seeing the full picture. CBCT imaging helps us plan with greater accuracy, reduce uncertainty and provide treatment that is safer, more predictable and more comfortable for you.",
        "Your health, safety and confidence remain at the centre of everything we do.",
      ] },
    ],
    disclaimer: "A scan supports your dentist's assessment and does not diagnose a condition on its own. It must be interpreted by a qualified dentist alongside a clinical examination.",
    image: "tech/cbct-opg",
    alt: "A panoramic and cone beam CT X-ray unit in a clinic room",
  },
  {
    id: "class-b-autoclave",
    clinicKey: "autoclave",
    name: "Class B Autoclave",
    summary: "Advanced steam sterilisation technology supporting patient safety and infection control.",
    tag: "Patient Safety & Hygiene",
    heading: "Your Safety. Our Priority.",
    intro: [
      "At Dr Bobby Thomas Dental & Implant Centre, patient safety and hygiene are an essential part of every dental procedure.",
      "Our clinic uses a Class B Autoclave Sterilisation System, an advanced steam sterilisation technology designed to sterilise reusable dental instruments before they are used for patient care.",
      "Using high-pressure saturated steam and controlled sterilisation cycles, a Class B autoclave is designed to sterilise instruments, including hollow and more complex instruments, by removing air from the chamber to allow effective steam penetration.",
    ],
    sections: [
      { type: "steps", h: "How Class B Autoclave Sterilisation Works", items: [
        ["Instrument Preparation", "Reusable dental instruments are cleaned, inspected and prepared for the sterilisation process."],
        ["Air Removal", "The autoclave uses a vacuum-based process to remove air from the chamber and instrument spaces, allowing steam to reach the surfaces that need sterilisation."],
        ["Steam Sterilisation", "High-pressure saturated steam is introduced at a controlled temperature and pressure for the required sterilisation cycle."],
        ["Drying & Completion", "Following the sterilisation phase, the instruments undergo a drying process to help ensure they are ready for safe storage or use."],
        ["Sterilisation Monitoring", "Sterilisation cycles are monitored according to the manufacturer's instructions and applicable infection-control protocols."],
      ] },
      { type: "list", style: "check", h: "Key Benefits", items: [
        "Designed for effective sterilisation of reusable dental instruments.",
        "Supports sterilisation of hollow and complex instruments.",
        "Vacuum-assisted air removal for improved steam penetration.",
        "Helps maintain high standards of infection prevention and control.",
        "Supports patient safety during dental procedures.",
        "Promotes a consistent and controlled instrument sterilisation process.",
      ] },
      { type: "text", h: "Our Commitment to Patient Safety", p: [
        "We believe quality dental care begins with a clean and safe clinical environment. Our Class B Autoclave Sterilisation System forms an important part of our infection-control practices, helping ensure that reusable instruments undergo appropriate sterilisation before patient use.",
        "Your health, safety and confidence remain at the centre of everything we do.",
      ] },
    ],
    image: "tech/class-b-autoclave",
    alt: "A benchtop Class B autoclave with its water treatment cartridge",
    credit: {
      author: "Sterilgutassistentin",
      source: "https://commons.wikimedia.org/wiki/File:Melag_Autoclave_01.JPG",
      license: "GPL",
      licenseUrl: "https://www.gnu.org/licenses/gpl-3.0.html",
    },
  },
];
