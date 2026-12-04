/* Site content, taken from the clinic's content document. */
/* the numbers here are the main line (Magrath Road); each clinic also has its own below.
   The email address is for patients abroad. */
export const site = {
  "name": "Dr. Bobby Thomas Dental & Implant Centre",
  "phone": "+91 90360 31742",
  "phoneHref": "tel:+919036031742",
  "whatsapp": "https://wa.me/919036031742",
  "email": "thomasbobby228@gmail.com"
};

/** Opens the visitor's mail app with the subject filled in. */
export const emailHref = `mailto:${site.email}?subject=${encodeURIComponent("Dental enquiry from abroad")}`;

export type Treatment = { id: string; name: string; short: string };
export const treatments: Treatment[] = [
  {
    "id": "general-dentistry",
    "name": "General Dentistry",
    "short": "Routine dental examinations, fillings and restorative procedures to maintain oral health and address common dental problems."
  },
  {
    "id": "teeth-cleaning",
    "name": "Teeth Cleaning & Scaling",
    "short": "Professional dental cleaning to remove plaque and hardened deposits, supporting healthier teeth and gums."
  },
  {
    "id": "gum-periodontal",
    "name": "Gum & Periodontal Therapy",
    "short": "Dental care focused on gum health, including the assessment and management of bleeding gums, gum inflammation and periodontal conditions."
  },
  {
    "id": "root-canal",
    "name": "Root Canal Treatment",
    "short": "Treatment to address infection or inflammation inside a tooth while helping preserve the natural tooth wherever possible."
  },
  {
    "id": "dental-implants",
    "name": "Dental Implants",
    "short": "Implant-based tooth replacement options designed to restore the function and appearance of missing teeth."
  },
  {
    "id": "cosmetic-dentistry",
    "name": "Cosmetic & Aesthetic Dentistry",
    "short": "Dental treatments that enhance the appearance of your smile through options such as whitening, veneers and smile design."
  },
  {
    "id": "crowns-bridges",
    "name": "Crowns & Bridges",
    "short": "Restorative dental solutions to strengthen damaged teeth or replace missing teeth while maintaining a natural-looking appearance."
  },
  {
    "id": "orthodontics",
    "name": "Orthodontics",
    "short": "Braces and clear aligner options to improve tooth alignment and address bite-related concerns."
  },
  {
    "id": "pediatric-dentistry",
    "name": "Pediatric Dentistry",
    "short": "Preventive and general dental care for children, with an emphasis on comfortable dental visits and healthy oral habits."
  },
  {
    "id": "tmj-facial-pain",
    "name": "TMJ & Facial Pain",
    "short": "Assessment and management of jaw joint discomfort, jaw clicking, teeth grinding and related facial pain concerns."
  },
  {
    "id": "dentofacial-care",
    "name": "Dentofacial Care",
    "short": "Care that looks at how your teeth, jaws, bite and facial structure work together to support comfort, function and appearance."
  }
];

/* `role` and `photo` are left out until the clinic supplies them.
   `listQuals` shows the qualifications in the About page list, for a doctor without a role.
   `profession` and `degree` are the two short lines on a doctor card. `profession` stands in where no role
   was supplied and was read from that doctor's degrees: to be confirmed by the clinic. */
export type Doctor = { id: string; name: string; role?: string; photo?: string; listQuals?: boolean; profession?: string; degree?: string };
export const doctors: Doctor[] = [
  {
    "id": "bobby-thomas",
    "degree": "BDS, FICOI · 30+ years",
    "name": "Dr. Bobby Thomas",
    "role": "Dentist & Implantologist",
    "photo": "doctor-bobby-thomas"
  },
  {
    "id": "pranav",
    "profession": "Orthodontist",
    "degree": "MDS, Orthodontics and Dentofacial Orthopedics · Invisalign Provider",
    "name": "Dr. Pranav Pradeep",
    "photo": "doctor-pranav",
    "listQuals": true
  },
  {
    "id": "saad-ahmed",
    "degree": "BDS, Fellowship in Endodontics",
    "name": "Dr. Saad Ahmed",
    "role": "Resident Dentist – Fellowship in Endodontics",
    "photo": "doctor-saad-ahmed"
  },
  {
    "id": "aswathy",
    "profession": "Periodontist",
    "degree": "MDS Periodontology · Certificate Course in Oral Implantology",
    "name": "Dr. Aswathy Prabhu",
    "photo": "doctor-aswathy",
    "listQuals": true
  },
  {
    "id": "rajaram",
    "name": "Dr. Rajaram S",
    "role": "Conservative Dentist and Endodontist",
    "photo": "doctor-rajaram"
  },
  {
    "id": "amit-asudani",
    "degree": "BDS, MSc Orthodontics",
    "name": "Dr. Amit Asudani",
    "role": "Orthodontics, Clear Aligners & Smile Design",
    "photo": "doctor-amit-asudani"
  },
  {
    "id": "romir-navaneetham",
    "profession": "Implantologist & TMJ Specialist",
    "degree": "MDS · FICIO (USA), FTMJF",
    "name": "Dr. Romir Navaneetham",
    "photo": "doctor-romir-navaneetham",
    "listQuals": true
  }
];

export type Clinic = { id: string; name: string; label: string; address: string; areas: string[]; map: string; tech: string[]; phone: string; phoneHref: string; whatsapp: string };
export const clinics: Clinic[] = [
  {
    "id": "egl",
    "name": "EGL, Domlur",
    "label": "EGL – Embassy Golf Links",
    "address": "First Floor, Above Pyramid Food Court, EGL Embassy Golf Links, Domlur, Bengaluru.",
    "areas": [
      "Domlur",
      "Indiranagar",
      "Embassy Golf Links"
    ],
    "map": "https://www.google.com/maps/search/?api=1&query=Pyramid+Food+Court+Embassy+Golf+Links+Domlur+Bengaluru",
    "tech": [
      "Laser Dentistry",
      "Digital Dental Scanning",
      "Scano Air"
    ],
    "phone": "+91 89714 02494",
    "phoneHref": "tel:+918971402494",
    "whatsapp": "https://wa.me/918971402494"
  },
  {
    "id": "magrath",
    "name": "Magrath Road, Ashok Nagar",
    "label": "Magrath Road – Opp. Garuda Mall",
    "address": "3rd Floor, Sadat Court, Magrath Road, Opposite Garuda Mall, Bengaluru, Karnataka – 560025.",
    "areas": [
      "MG Road",
      "Ashok Nagar",
      "Richmond Road",
      "Central Bengaluru"
    ],
    "map": "https://www.google.com/maps/search/?api=1&query=Sadat+Court+Magrath+Road+Bengaluru+560025",
    "tech": [
      "Laser Dentistry",
      "Digital Dental Scanning",
      "Dental Microscope"
    ],
    "phone": "+91 90360 31742",
    "phoneHref": "tel:+919036031742",
    "whatsapp": "https://wa.me/919036031742"
  }
];

export const faqs: [question: string, answer: string][] = [
  [
    "How can I book an appointment?",
    "You can book an appointment through our website, contact our clinic directly or reach out to us through WhatsApp."
  ],
  [
    "What should I bring for my first dental consultation?",
    "You may bring previous dental records, X-rays, relevant medical information and a list of any dental concerns you would like to discuss."
  ],
  [
    "How do I know which dental treatment is right for me?",
    "Our dentist will examine your teeth and gums, understand your concerns and explain the suitable treatment options based on your dental condition."
  ],
  [
    "Do you provide dental implant treatment?",
    "Yes. Dental implant consultations and treatment options are available. Suitability depends on individual oral health and clinical assessment."
  ],
  [
    "Do you provide pre-wedding smile consultations?",
    "Yes. You can enquire about a pre-wedding smile consultation to explore teeth whitening, smile design and other suitable cosmetic dental options."
  ],
  [
    "How much does dental treatment cost?",
    "The cost depends on the treatment required, the complexity of the dental condition and the individual treatment plan. Contact our clinic for consultation and fee details."
  ],
  [
    "Where is the dental clinic located?",
    "We have two clinics in Bengaluru: one on Magrath Road, Ashok Nagar, opposite Garuda Mall, and one at EGL Embassy Golf Links, Domlur."
  ]
];
