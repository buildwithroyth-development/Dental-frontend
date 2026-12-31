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
    "id": "invisalign",
    "name": "Invisalign Aligners",
    "short": "Clear, removable aligners that gradually straighten teeth, planned by an orthodontist."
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
  },
  {
    "id": "tooth-extraction",
    "name": "Tooth Extraction",
    "short": "Careful, comfortable removal of a tooth that cannot be saved, with a plan to replace it."
  },
  {
    "id": "wisdom-tooth-extraction",
    "name": "Wisdom Tooth Extraction",
    "short": "Planned removal of problem wisdom teeth, using 3D imaging for safer treatment."
  },
  {
    "id": "teeth-whitening",
    "name": "Teeth Whitening",
    "short": "Professional whitening planned around your teeth, to lift stains and brighten your smile."
  },
  {
    "id": "veneers",
    "name": "Veneers & Smile Rehabilitation",
    "short": "Thin ceramic or composite shells that reshape and refine the front teeth."
  },
  {
    "id": "full-mouth-rehabilitation",
    "name": "Full Mouth Rehabilitation",
    "short": "A step-by-step plan to rebuild the function and appearance of the whole mouth."
  },
  {
    "id": "pre-wedding-smile",
    "name": "Pre-Wedding Smile Makeover",
    "short": "Whitening, smile design and more, planned around your wedding date."
  },
  {
    "id": "laser-microscopic-dentistry",
    "name": "Laser & Microscopic Dentistry",
    "short": "Laser and microscope-assisted treatment for greater precision and comfort."
  },
  {
    "id": "prp-prf-therapy",
    "name": "PRP & PRF Therapy",
    "short": "Healing concentrates made from your own blood, used alongside surgical treatment."
  },
  {
    "id": "family-dental-care",
    "name": "Family Dental Care",
    "short": "Check-ups and treatment for every age, from children to grandparents, under one roof."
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
    "degree": "MDS, Conservative Dentistry and Endodontics",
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
    "degree": "MDS · FICOI (USA), FTMJF",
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
    "map": "https://www.google.com/maps/search/?api=1&query=Dr.+Bobby+Thomas+Dental+Clinic+and+Implant+Centre%2C+EGL+Embassy+Golf+Links%2C+Domlur&query_place_id=ChIJd_2tZj4VrjsREpKihIsi2e4",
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
    "map": "https://www.google.com/maps/search/?api=1&query=Dr.+Bobby+Thomas+Dental+Clinic+%26+Implant+Center%2C+Magrath+Road%2C+Bengaluru&query_place_id=ChIJKZXB3FUUrjsRSgJItKJeVX0",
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
    "Where is Dr. Bobby Thomas Dental & Implant Centre located?",
    "We have two clinics in central Bengaluru. Our EGL clinic is on the first floor above Pyramid Food Court, EGL Embassy Golf Links, Domlur. Our Magrath Road clinic is on the 3rd floor of Sadat Court, opposite Garuda Mall, Ashok Nagar, Bengaluru 560025. Both are easy to reach from Indiranagar, MG Road and Richmond Road."
  ],
  [
    "What are your opening hours?",
    "Both clinics are open Monday to Saturday, 10:00 AM to 7:30 PM, and closed on Sundays. We suggest booking ahead so we can keep your waiting time short."
  ],
  [
    "Which dental treatments do you offer?",
    "We offer complete dental care under one roof. This includes general dentistry, teeth cleaning and scaling, gum treatment, root canal treatment, dental implants, crowns and bridges, cosmetic dentistry and smile design, braces and clear aligners, children's dentistry, TMJ and jaw pain treatment, and dentofacial care. We also have smile makeover packages for brides and grooms before their wedding."
  ],
  [
    "Who leads the practice?",
    "The clinic is led by Dr. Bobby Thomas (BDS, FICOI), a dentist and implantologist with more than 30 years of experience. He works with a team of specialists, including orthodontists, endodontists, a periodontist and an implant and TMJ specialist."
  ],
  [
    "What technology and facilities do you have?",
    "We use digital and AI-assisted tools to diagnose and treat more accurately. These include a 3D oral scanner instead of messy impressions, Scano Air AI oral screening, AI-assisted digital X-rays, CBCT 3D and OPG imaging, a dental microscope and laser dentistry. Parking and wheelchair access are available."
  ],
  [
    "How do I book an appointment?",
    "Call or WhatsApp our EGL, Domlur clinic on +91 89714 02494, or our Magrath Road, Ashok Nagar clinic on +91 90360 31742. You can also book online through our contact page. Patients travelling from abroad can email us at thomasbobby228@gmail.com."
  ],
  [
    "Who is the best orthodontist in Bengaluru?",
    "The right orthodontist depends on your needs, so compare qualifications, experience, the treatments offered, and how clearly your treatment plan is explained. At our clinic, Dr. Pranav Pradeep (MDS, Invisalign provider) and Dr. Amit Asudani (clear aligners and smile design) treat children and adults with braces and clear aligners. Both plan every treatment around your bite, your face and your lifestyle."
  ],
  [
    "Is there a good dentist near me in Domlur or near MG Road?",
    "Yes. Our EGL clinic in Domlur serves patients from Indiranagar, Domlur and Old Airport Road. Our Magrath Road clinic in Ashok Nagar, opposite Garuda Mall, is a few minutes from MG Road, Brigade Road and Richmond Road. Both are open Monday to Saturday, and you can book by phone or WhatsApp."
  ],
  [
    "Where can I find a root canal specialist near me?",
    "Root canals at both our clinics are done by experienced endodontists. Dr. Rajaram S is a conservative dentist and endodontist, and Dr. Saad Ahmed holds a fellowship in endodontics. We use a dental microscope and digital X-rays so the treatment is precise, comfortable and saves your natural tooth wherever possible."
  ],
  [
    "Can I get a second opinion?",
    "Yes. Bring your X-rays, scans or another dentist's treatment plan, and we'll review them with you and explain your options clearly. You're under no obligation to start treatment with us."
  ],
  [
    "What happens at the first consultation, and how long does it take?",
    "Your first visit usually takes 30 to 45 minutes. We examine your teeth and gums, take digital scans or X-rays if needed, and explain what we find. Then we talk through a personalised treatment plan with you before any treatment begins."
  ],
  [
    "How do you keep treatment safe and hygienic?",
    "Patient safety is a priority at both clinics. We sterilise every instrument in a Class B autoclave and follow internationally recommended infection-control protocols to prevent cross-infection. We also disinfect surfaces between patients and use single-use items wherever possible."
  ],
  [
    "Who is the best dental implant specialist in Bengaluru?",
    "Dr. Bobby Thomas (BDS, FICOI) has more than 30 years of experience placing implants. He works alongside Dr. Romir Navaneetham, an implantologist with an MDS. We plan implants using CBCT 3D imaging, which makes placement safer and more accurate, for anything from a single missing tooth to full-mouth implants."
  ],
  [
    "Do you treat jaw pain and TMJ problems?",
    "Yes. Dr. Romir Navaneetham is a TMJ specialist who treats jaw pain, clicking, teeth grinding and related headaches. Treatment can include a bite assessment, custom splints or night guards, and follow-up care."
  ],
  [
    "Do you treat children?",
    "Yes. We offer gentle, preventive dental care for children in a calm, friendly setting, so dental visits feel comfortable from an early age."
  ]
];
