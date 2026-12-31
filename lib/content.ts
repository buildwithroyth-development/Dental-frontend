/* Detail-page content, taken from the clinic's content document.
   Only server components import this, so it stays out of the browser bundle. */

import { treatmentDocs } from "./treatment-docs";

export type Pair = [title: string, text: string];

export type Section =
  | { type: "text"; h: string; p: string[] }
  | { type: "list"; h: string; items: string[]; style?: string; note?: string }
  | { type: "steps"; h: string; items: Pair[] }
  | { type: "options"; h: string; items: Pair[] }
  | { type: "pair"; items: [title: string, paragraphs: string[]][] }
  | { type: "table"; h: string; head: string[]; rows: string[][] }
  | { type: "mixed"; h: string; blocks: Section[] };

export type TreatmentDetail = {
  fullName: string; seoTitle: string; meta: string; keywords: string[];
  heading: string; intro: string[]; sections: Section[]; faqs: Pair[];
};

const earlierDetails = {
  "general-dentistry": {
    "fullName": "General Dentistry",
    "seoTitle": "General Dentist in Bengaluru | Dental Check-ups & Fillings",
    "meta": "Looking for general dental care in Bengaluru? Explore dental check-ups, tooth fillings and restorative treatments at Dr. Bobby Thomas Dental & Implant Centre.",
    "keywords": [
      "General Dentist in Bengaluru",
      "General Dental Clinic in Bangalore",
      "Dental Check-up in Bengaluru",
      "Tooth Filling Treatment in Bangalore"
    ],
    "heading": "Complete Dental Care for a Healthier Smile.",
    "intro": [
      "Maintaining good oral health starts with regular dental care. At Dr. Bobby Thomas Dental & Implant Centre, we provide general dentistry services to help identify, prevent and manage common dental conditions.",
      "From routine dental examinations and cavity detection to fillings and minor restorative procedures, our focus is on maintaining healthy teeth and supporting long-term oral health."
    ],
    "sections": [
      {
        "type": "text",
        "h": "Understanding General Dentistry",
        "p": [
          "General dentistry focuses on the prevention, diagnosis and treatment of common dental conditions affecting the teeth, gums and overall oral health.",
          "Regular dental visits help identify potential problems early and allow appropriate treatment before they become more complex."
        ]
      },
      {
        "type": "list",
        "h": "When Might You Need General Dental Care?",
        "items": [
          "Toothache or dental discomfort",
          "Visible cavities or tooth decay",
          "Broken or chipped teeth",
          "Sensitivity to hot or cold foods",
          "Bleeding or swollen gums",
          "Routine oral health examinations"
        ]
      },
      {
        "type": "list",
        "h": "General Dental Services",
        "style": "check",
        "items": [
          "Comprehensive Dental Examination",
          "Dental Fillings",
          "Cavity Treatment",
          "Minor Tooth Restoration",
          "Preventive Dental Care",
          "Oral Health Assessment"
        ]
      },
      {
        "type": "steps",
        "h": "How Does the Treatment Work?",
        "items": [
          [
            "Dental Examination",
            "The dentist evaluates your teeth, gums and overall oral health."
          ],
          [
            "Diagnosis",
            "Dental concerns are identified and suitable treatment options are explained."
          ],
          [
            "Treatment Planning",
            "A personalised treatment plan is discussed."
          ],
          [
            "Follow-up",
            "Recommendations are provided to maintain oral health."
          ]
        ]
      }
    ],
    "faqs": [
      [
        "How often should I visit a dentist?",
        "The recommended frequency depends on your oral health, dental history and individual risk factors. Your dentist can advise a suitable schedule."
      ],
      [
        "Are dental fillings necessary for cavities?",
        "Dental fillings may be recommended to restore teeth affected by cavities, depending on the extent of tooth decay."
      ],
      [
        "Can regular dental check-ups prevent dental problems?",
        "Regular examinations help identify dental concerns early and support preventive oral care."
      ]
    ]
  },
  "teeth-cleaning": {
    "fullName": "Teeth Cleaning & Scaling",
    "seoTitle": "Teeth Cleaning & Scaling in Bengaluru | Dental Clinic",
    "meta": "Maintain healthier teeth and gums with professional teeth cleaning and scaling in Bengaluru. Book a dental cleaning consultation at Dr. Bobby Thomas Dental & Implant Centre.",
    "keywords": [
      "Teeth Cleaning in Bengaluru",
      "Dental Scaling in Bangalore",
      "Professional Teeth Cleaning",
      "Dental Polishing in Bengaluru"
    ],
    "heading": "Give Your Teeth the Care They Deserve.",
    "intro": [
      "Daily brushing and flossing are essential for oral hygiene, but plaque and hardened deposits can accumulate in areas that are difficult to clean.",
      "Professional teeth cleaning and scaling help remove these deposits, supporting healthier teeth and gums.",
      "At Dr. Bobby Thomas Dental & Implant Centre, we provide dental cleaning and preventive care based on individual oral health requirements."
    ],
    "sections": [
      {
        "type": "text",
        "h": "Understanding Teeth Cleaning & Scaling",
        "p": [
          "Dental scaling is a professional cleaning procedure that removes plaque and hardened deposits, known as tartar or calculus, from tooth surfaces and areas around the gums.",
          "Polishing may also be performed to smooth tooth surfaces and remove certain surface stains."
        ]
      },
      {
        "type": "list",
        "h": "When Might You Need Dental Scaling?",
        "items": [
          "Plaque or tartar accumulation",
          "Bleeding gums",
          "Persistent bad breath",
          "Surface staining",
          "Gum inflammation",
          "Routine preventive dental maintenance"
        ]
      },
      {
        "type": "list",
        "h": "Benefits of Professional Teeth Cleaning",
        "style": "check",
        "items": [
          "Helps remove plaque and tartar",
          "Supports healthier gums",
          "Helps manage certain causes of bad breath",
          "Helps maintain oral hygiene",
          "Supports early identification of gum-related concerns"
        ]
      },
      {
        "type": "steps",
        "h": "How Does the Procedure Work?",
        "items": [
          [
            "Oral Examination",
            "The dentist checks your teeth and gum condition."
          ],
          [
            "Scaling",
            "Plaque and hardened deposits are removed using appropriate dental instruments."
          ],
          [
            "Polishing",
            "Polishing may be performed when suitable."
          ],
          [
            "Oral Hygiene Guidance",
            "You receive recommendations for brushing, flossing and maintaining oral health."
          ]
        ]
      }
    ],
    "faqs": [
      [
        "Does dental scaling damage teeth?",
        "Professional scaling performed appropriately by a dental professional is intended to remove deposits without damaging healthy tooth structure."
      ],
      [
        "Does teeth cleaning cause sensitivity?",
        "Some patients may experience temporary sensitivity after cleaning, particularly when there is significant deposit removal or gum recession."
      ],
      [
        "How often should I get teeth cleaning?",
        "The recommended frequency depends on your gum health, plaque accumulation and individual dental requirements."
      ]
    ]
  },
  "gum-periodontal": {
    "fullName": "Gum & Periodontal Therapy",
    "seoTitle": "Gum Treatment in Bengaluru | Periodontal Therapy",
    "meta": "Get professional gum care in Bengaluru for bleeding gums, gum inflammation and periodontal concerns at Dr. Bobby Thomas Dental & Implant Centre.",
    "keywords": [
      "Gum Treatment in Bengaluru",
      "Periodontal Treatment in Bangalore",
      "Bleeding Gums Treatment",
      "Gum Disease Treatment"
    ],
    "heading": "Healthy Gums Are the Foundation of a Healthy Smile.",
    "intro": [
      "Healthy gums play an important role in supporting your teeth and maintaining overall oral health.",
      "Bleeding gums, swelling, persistent bad breath and gum recession can be signs of underlying gum conditions that require professional attention.",
      "At Dr. Bobby Thomas Dental & Implant Centre, we assess gum health and recommend appropriate periodontal care based on the severity of the condition."
    ],
    "sections": [
      {
        "type": "text",
        "h": "Understanding Gum & Periodontal Therapy",
        "p": [
          "Periodontal therapy focuses on the prevention, diagnosis and management of conditions affecting the gums and supporting structures of the teeth.",
          "Gum disease can range from early gum inflammation (gingivitis) to more advanced periodontal disease that may affect the supporting bone."
        ]
      },
      {
        "type": "list",
        "h": "Common Signs of Gum Problems",
        "items": [
          "Bleeding while brushing or flossing",
          "Swollen or tender gums",
          "Persistent bad breath",
          "Gum recession",
          "Loose teeth",
          "Changes in the way teeth fit together"
        ]
      },
      {
        "type": "list",
        "h": "Treatment Options",
        "style": "check",
        "items": [
          "Professional Scaling",
          "Deep Cleaning / Root Surface Debridement",
          "Periodontal Assessment",
          "Gum Maintenance",
          "Personalised Oral Hygiene Guidance"
        ],
        "note": "The treatment depends on the type and severity of the gum condition."
      },
      {
        "type": "steps",
        "h": "Treatment Process",
        "items": [
          [
            "Gum Examination",
            "The dentist evaluates gum health and supporting structures."
          ],
          [
            "Diagnosis",
            "The severity and extent of periodontal concerns are assessed."
          ],
          [
            "Treatment Planning",
            "Suitable periodontal treatment options are explained."
          ],
          [
            "Maintenance",
            "Follow-up visits and oral hygiene guidance help manage gum health."
          ]
        ]
      }
    ],
    "faqs": [
      [
        "Why do my gums bleed when brushing?",
        "Bleeding gums can be associated with gum inflammation, plaque accumulation or other oral health conditions. A dental examination can identify the cause."
      ],
      [
        "Can gum disease affect my teeth?",
        "Advanced periodontal disease can damage the supporting structures of teeth and may lead to tooth mobility or tooth loss."
      ],
      [
        "Can gum disease be treated?",
        "Many gum conditions can be managed with professional treatment and appropriate oral hygiene. The treatment depends on the severity."
      ]
    ]
  },
  "root-canal": {
    "fullName": "Root Canal Treatment",
    "seoTitle": "Root Canal Treatment in Bengaluru | Save Your Natural Tooth",
    "meta": "Need root canal treatment in Bengaluru? Explore treatment options to manage tooth infection and preserve natural teeth at Dr. Bobby Thomas Dental & Implant Centre.",
    "keywords": [
      "Root Canal Treatment in Bengaluru",
      "Root Canal Specialist in Bangalore",
      "RCT Treatment in Bangalore",
      "Tooth Pain Treatment"
    ],
    "heading": "Save Your Natural Tooth with the Right Care.",
    "intro": [
      "A damaged or infected tooth does not always need to be removed. Root canal treatment may help preserve a natural tooth by treating infection or inflammation inside it.",
      "At Dr. Bobby Thomas Dental & Implant Centre, we assess the condition of the affected tooth and explain suitable treatment options to help preserve your natural smile whenever possible."
    ],
    "sections": [
      {
        "type": "text",
        "h": "What Is Root Canal Treatment?",
        "p": [
          "Root canal treatment is a dental procedure used to treat infection or inflammation affecting the pulp, the soft tissue inside a tooth.",
          "During the procedure, the affected pulp tissue is removed, the root canal system is cleaned and disinfected, and the space is sealed.",
          "A suitable restoration, such as a dental crown, may be recommended to protect the treated tooth."
        ]
      },
      {
        "type": "list",
        "h": "When Might You Need a Root Canal?",
        "items": [
          "Persistent toothache",
          "Sensitivity to hot or cold that lingers",
          "Deep tooth decay",
          "Infection or swelling around a tooth",
          "Tooth damage due to injury",
          "Discomfort while biting or chewing"
        ]
      },
      {
        "type": "list",
        "h": "Benefits of Root Canal Treatment",
        "style": "check",
        "items": [
          "Helps address infection inside the tooth",
          "Can preserve the natural tooth",
          "Helps restore chewing function",
          "May reduce pain associated with dental infection",
          "Helps avoid extraction when the tooth is restorable"
        ]
      },
      {
        "type": "steps",
        "h": "How Does Root Canal Treatment Work?",
        "items": [
          [
            "Examination",
            "The dentist examines the affected tooth and may recommend X-rays."
          ],
          [
            "Diagnosis",
            "The condition of the tooth and surrounding structures is assessed."
          ],
          [
            "Cleaning",
            "The infected or inflamed pulp is removed, and the root canal system is cleaned."
          ],
          [
            "Sealing",
            "The cleaned canals are filled and sealed."
          ],
          [
            "Restoration",
            "A suitable filling or crown may be recommended to protect the tooth."
          ]
        ]
      }
    ],
    "faqs": [
      [
        "Is root canal treatment painful?",
        "The procedure is generally performed using local anaesthesia. Some temporary discomfort may occur after treatment."
      ],
      [
        "How long does root canal treatment take?",
        "The number of appointments depends on the tooth, the complexity of the case and the treatment requirements."
      ],
      [
        "Will I need a crown after root canal treatment?",
        "Some treated teeth require a crown for additional protection, depending on the amount of remaining tooth structure and clinical assessment."
      ],
      [
        "Can a root canal save a severely damaged tooth?",
        "Some severely damaged teeth can be preserved, but the dentist must assess whether the tooth is restorable."
      ]
    ]
  },
  "dental-implants": {
    "fullName": "Dental Implants",
    "seoTitle": "Dental Implants in Bengaluru | Tooth Replacement Solutions",
    "meta": "Explore dental implant treatment in Bengaluru for replacing missing teeth and restoring function. Consult Dr. Bobby Thomas Dental & Implant Centre for personalised implant planning.",
    "keywords": [
      "Dental Implants in Bengaluru",
      "Dental Implant Clinic in Bangalore",
      "Missing Teeth Replacement",
      "Full Mouth Dental Implants",
      "Implantologist in Bengaluru"
    ],
    "heading": "Restore Your Smile with Dental Implants.",
    "intro": [
      "Missing teeth can affect your ability to chew, speak and feel confident about your smile.",
      "Dental implants offer a fixed tooth replacement option designed to restore the appearance and function of missing teeth.",
      "At Dr. Bobby Thomas Dental & Implant Centre, we evaluate your oral health, bone condition and individual requirements to help determine whether dental implants may be suitable for you."
    ],
    "sections": [
      {
        "type": "text",
        "h": "What Are Dental Implants?",
        "p": [
          "Dental implants are small posts, commonly made from titanium, that are placed in the jawbone to act as artificial tooth roots.",
          "After appropriate healing and integration with the surrounding bone, a dental crown, bridge or other prosthetic restoration can be attached.",
          "Dental implants can be used to replace a single missing tooth, multiple missing teeth or support selected full-arch restoration options."
        ]
      },
      {
        "type": "list",
        "h": "When Might You Consider Dental Implants?",
        "items": [
          "Missing one or more teeth",
          "Difficulty chewing due to missing teeth",
          "Difficulty with removable dentures",
          "Desire for a fixed tooth replacement option",
          "Multiple missing teeth",
          "Need for full-arch dental rehabilitation"
        ]
      },
      {
        "type": "options",
        "h": "Dental Implant Treatment Options",
        "items": [
          [
            "Single Tooth Implant",
            "A treatment option for replacing an individual missing tooth."
          ],
          [
            "Multiple Dental Implants",
            "Implant-supported solutions for patients missing several teeth."
          ],
          [
            "Full-Mouth Implant Rehabilitation",
            "Comprehensive treatment planning for patients with extensive tooth loss or significant dental restoration requirements."
          ],
          [
            "Implant-Supported Prosthetics",
            "Dental restorations supported by strategically placed implants."
          ]
        ]
      },
      {
        "type": "list",
        "h": "Benefits of Dental Implants",
        "style": "check",
        "items": [
          "Provide a fixed tooth replacement option",
          "Help restore chewing function",
          "Can support natural-looking dental restorations",
          "Help maintain dental function",
          "Do not require support from neighbouring teeth in the same way as a conventional tooth-supported bridge"
        ]
      },
      {
        "type": "steps",
        "h": "How Does Dental Implant Treatment Work?",
        "items": [
          [
            "Consultation",
            "Your dental condition and expectations are discussed."
          ],
          [
            "Assessment",
            "Bone condition, gum health and suitability are evaluated using appropriate examinations and imaging."
          ],
          [
            "Treatment Planning",
            "An individual implant treatment plan is prepared."
          ],
          [
            "Implant Placement",
            "The implant is placed through a surgical procedure when appropriate."
          ],
          [
            "Healing",
            "Time is allowed for the implant to integrate with the surrounding bone."
          ],
          [
            "Restoration",
            "The appropriate crown or prosthetic restoration is attached."
          ]
        ]
      }
    ],
    "faqs": [
      [
        "Are dental implants suitable for everyone?",
        "Not everyone is automatically suitable for dental implants. Bone quality, gum health, medical history and other factors must be assessed."
      ],
      [
        "How long do dental implants last?",
        "The lifespan depends on oral hygiene, implant maintenance, general health and other individual factors."
      ],
      [
        "Is dental implant treatment painful?",
        "Implant placement is generally performed under local anaesthesia. Some discomfort and swelling may occur during recovery."
      ],
      [
        "Can I replace multiple missing teeth with implants?",
        "Yes. Depending on the clinical condition, implants may support individual crowns, bridges or full-arch restorations."
      ]
    ]
  },
  "cosmetic-dentistry": {
    "fullName": "Cosmetic & Aesthetic Dentistry",
    "seoTitle": "Cosmetic Dentist in Bengaluru | Smile Enhancement & Veneers",
    "meta": "Explore cosmetic dentistry in Bengaluru, including veneers, teeth whitening and smile enhancement at Dr. Bobby Thomas Dental & Implant Centre.",
    "keywords": [
      "Cosmetic Dentist in Bengaluru",
      "Cosmetic Dentistry in Bangalore",
      "Smile Enhancement in Bengaluru",
      "Dental Veneers in Bangalore",
      "Aesthetic Dentistry"
    ],
    "heading": "Enhance Your Smile. Express Your Confidence.",
    "intro": [
      "Your smile is an important part of your personality. Cosmetic dentistry focuses on improving the appearance of teeth while considering overall oral health and function.",
      "At Dr. Bobby Thomas Dental & Implant Centre, we explore personalised smile enhancement options based on your dental condition, facial features and expectations.",
      "From teeth whitening and veneers to smile design, discover treatment options that may help you achieve a smile that feels natural to you."
    ],
    "sections": [
      {
        "type": "text",
        "h": "What Is Cosmetic Dentistry?",
        "p": [
          "Cosmetic dentistry includes dental procedures designed to improve the appearance of teeth and smiles.",
          "Treatment options may address tooth colour, shape, size, alignment and visible imperfections.",
          "Depending on the patient's condition, cosmetic procedures may also contribute to restoring certain functional aspects of the teeth."
        ]
      },
      {
        "type": "options",
        "h": "Cosmetic Dental Treatment Options",
        "items": [
          [
            "Teeth Whitening",
            "Professional whitening options to address certain types of tooth discolouration."
          ],
          [
            "Dental Veneers",
            "Thin custom-made coverings placed on the front surface of selected teeth to improve their appearance."
          ],
          [
            "Smile Design",
            "A personalised approach to planning smile enhancements based on tooth proportions, facial balance and oral health."
          ],
          [
            "Dental Bonding",
            "A procedure using tooth-coloured restorative material to improve selected imperfections."
          ],
          [
            "Cosmetic Crowns",
            "Restorations that improve the appearance and restore damaged or weakened teeth when clinically indicated."
          ]
        ]
      },
      {
        "type": "list",
        "h": "When Might You Consider Cosmetic Dentistry?",
        "items": [
          "Discoloured or stained teeth",
          "Chipped or worn teeth",
          "Uneven tooth appearance",
          "Gaps between teeth",
          "Irregular tooth shapes",
          "Desire to improve overall smile appearance"
        ]
      },
      {
        "type": "steps",
        "h": "How Does Cosmetic Dental Treatment Work?",
        "items": [
          [
            "Smile Consultation",
            "Discuss your smile goals and expectations."
          ],
          [
            "Dental Assessment",
            "Evaluate tooth structure, gum health and bite."
          ],
          [
            "Treatment Planning",
            "Explore suitable cosmetic options."
          ],
          [
            "Treatment",
            "Complete the selected procedure based on clinical suitability."
          ],
          [
            "Maintenance",
            "Receive guidance to maintain your dental results."
          ]
        ]
      }
    ],
    "faqs": [
      [
        "What is the difference between cosmetic dentistry and general dentistry?",
        "General dentistry focuses on oral health and treating common dental problems, while cosmetic dentistry primarily focuses on improving smile appearance. Some procedures serve both purposes."
      ],
      [
        "Are dental veneers permanent?",
        "Veneers are long-term restorations. Some types require removal of a portion of tooth enamel, making the treatment irreversible."
      ],
      [
        "Can cosmetic dentistry fix uneven teeth?",
        "Depending on the condition, options may include orthodontics, veneers, bonding or other restorative treatments."
      ],
      [
        "Is cosmetic dentistry suitable for everyone?",
        "Suitability depends on oral health, existing dental conditions and the patient's expectations."
      ]
    ]
  },
  "crowns-bridges": {
    "fullName": "Crowns & Bridges",
    "seoTitle": "Dental Crowns & Bridges in Bengaluru | Restorative Dentistry",
    "meta": "Restore damaged or missing teeth with dental crowns and bridges in Bengaluru. Explore personalised restorative dental care at Dr. Bobby Thomas Dental & Implant Centre.",
    "keywords": [
      "Dental Crowns in Bengaluru",
      "Dental Bridges in Bangalore",
      "Tooth Crown Treatment",
      "Dental Restoration in Bengaluru"
    ],
    "heading": "Restore Strength, Function and Confidence to Your Smile.",
    "intro": [
      "Damaged, weakened or missing teeth can affect everyday activities such as eating and speaking.",
      "Dental crowns and bridges are restorative treatment options designed to rebuild damaged teeth or replace missing teeth.",
      "At Dr. Bobby Thomas Dental & Implant Centre, we assess your dental condition and recommend appropriate restorative solutions based on your needs."
    ],
    "sections": [
      {
        "type": "pair",
        "items": [
          [
            "What Are Dental Crowns?",
            [
              "A dental crown is a custom-made restoration that covers a damaged or weakened tooth to restore its shape, strength and function.",
              "Crowns may be recommended after certain root canal procedures, for extensively damaged teeth or to restore selected dental implants."
            ]
          ],
          [
            "What Are Dental Bridges?",
            [
              "A dental bridge is a fixed dental restoration used to replace one or more missing teeth.",
              "Depending on the design, a conventional bridge is supported by neighbouring teeth, while other bridge designs may be supported by dental implants."
            ]
          ]
        ]
      },
      {
        "type": "list",
        "h": "When Might You Need Crowns or Bridges?",
        "items": [
          "Severely damaged teeth",
          "Teeth with extensive fillings",
          "Certain root canal-treated teeth",
          "Missing one or more teeth",
          "Broken or weakened teeth",
          "Replacement of selected dental restorations"
        ]
      },
      {
        "type": "list",
        "h": "Benefits",
        "style": "check",
        "items": [
          "Help restore tooth shape and function",
          "Provide support to weakened teeth",
          "Help replace missing teeth",
          "Can improve the appearance of the smile",
          "Provide fixed restoration options in suitable cases"
        ]
      },
      {
        "type": "steps",
        "h": "Treatment Process",
        "items": [
          [
            "Assessment",
            "The dentist evaluates the tooth and surrounding structures."
          ],
          [
            "Preparation",
            "The tooth may be prepared depending on the selected restoration."
          ],
          [
            "Impressions or Scans",
            "Measurements are taken to design the restoration."
          ],
          [
            "Restoration Placement",
            "The crown or bridge is fitted and adjusted."
          ],
          [
            "Follow-up",
            "Bite, comfort and restoration condition are reviewed."
          ]
        ]
      }
    ],
    "faqs": [
      [
        "How long do dental crowns last?",
        "Their lifespan varies depending on the material, oral hygiene, bite forces and maintenance."
      ],
      [
        "Are dental crowns painful?",
        "The procedure is generally performed using local anaesthesia where required. Some temporary sensitivity may occur."
      ],
      [
        "What is the difference between a crown and a bridge?",
        "A crown covers an individual tooth, while a bridge is used to replace missing teeth by connecting a restoration to supporting teeth or implants."
      ],
      [
        "Can a dental bridge replace multiple missing teeth?",
        "Selected bridge designs can replace multiple missing teeth, depending on the available support and clinical suitability."
      ]
    ]
  },
  "orthodontics": {
    "fullName": "Orthodontics: Braces & Clear Aligners",
    "seoTitle": "Braces & Clear Aligners in Bengaluru | Orthodontic Treatment",
    "meta": "Explore braces and clear aligner treatment in Bengaluru to improve tooth alignment and bite. Book an orthodontic consultation at Dr. Bobby Thomas Dental & Implant Centre.",
    "keywords": [
      "Orthodontist in Bengaluru",
      "Braces Treatment in Bangalore",
      "Clear Aligners in Bengaluru",
      "Teeth Straightening Treatment",
      "Orthodontic Clinic"
    ],
    "heading": "A Better-Aligned Smile Starts Here.",
    "intro": [
      "Misaligned teeth and bite-related concerns can affect both the appearance and function of your smile.",
      "Orthodontic treatment helps improve tooth alignment and address certain bite irregularities through options such as traditional braces and clear aligners.",
      "At Dr. Bobby Thomas Dental & Implant Centre, we help patients explore orthodontic options based on their dental condition and treatment goals."
    ],
    "sections": [
      {
        "type": "text",
        "h": "What Is Orthodontic Treatment?",
        "p": [
          "Orthodontics is a specialised area of dentistry focused on diagnosing and correcting irregularities in tooth alignment and jaw relationships.",
          "Treatment may involve braces, clear aligners or other orthodontic appliances depending on individual requirements."
        ]
      },
      {
        "type": "options",
        "h": "Treatment Options",
        "items": [
          [
            "Traditional Braces",
            "Fixed orthodontic appliances used to gradually move teeth into improved positions."
          ],
          [
            "Clear Aligners",
            "Removable, transparent aligner trays designed to move teeth progressively according to a treatment plan."
          ],
          [
            "Comprehensive Orthodontic Treatment",
            "A customised treatment approach to address selected alignment and bite concerns."
          ]
        ]
      },
      {
        "type": "list",
        "h": "When Might You Need Orthodontic Treatment?",
        "items": [
          "Crowded teeth",
          "Gaps between teeth",
          "Crooked teeth",
          "Overbite or underbite",
          "Crossbite",
          "Certain bite-related difficulties"
        ]
      },
      {
        "type": "list",
        "h": "Benefits",
        "style": "check",
        "items": [
          "Improves tooth alignment",
          "Can address selected bite problems",
          "May make oral hygiene easier in certain cases",
          "Helps improve smile appearance",
          "Can support better dental function"
        ]
      },
      {
        "type": "steps",
        "h": "Treatment Process",
        "items": [
          [
            "Orthodontic Consultation",
            "Discuss your concerns and expectations."
          ],
          [
            "Dental Assessment",
            "Evaluate tooth alignment, bite and oral health."
          ],
          [
            "Treatment Planning",
            "Determine an appropriate orthodontic approach."
          ],
          [
            "Appliance Placement",
            "Braces or aligners are provided based on the selected treatment."
          ],
          [
            "Periodic Reviews",
            "Progress is monitored and adjustments are made as needed."
          ],
          [
            "Retention",
            "Retainers may be recommended after active treatment to help maintain tooth positions."
          ]
        ]
      }
    ],
    "faqs": [
      [
        "What is the difference between braces and clear aligners?",
        "Braces are fixed appliances, whereas clear aligners are removable transparent trays. Their suitability depends on the complexity of the orthodontic condition."
      ],
      [
        "How long does orthodontic treatment take?",
        "Treatment duration varies based on tooth alignment, bite concerns and individual response to treatment."
      ],
      [
        "Are clear aligners suitable for everyone?",
        "No. Clear aligner suitability depends on the type and complexity of tooth movement required."
      ],
      [
        "Do braces hurt?",
        "Some temporary soreness or pressure may occur after placement and adjustments."
      ]
    ]
  },
  "pediatric-dentistry": {
    "fullName": "Pediatric Dentistry",
    "seoTitle": "Pediatric Dentist in Bengaluru | Children's Dental Care",
    "meta": "Looking for a children's dentist in Bengaluru? Explore preventive and general dental care for children at Dr. Bobby Thomas Dental & Implant Centre.",
    "keywords": [
      "Pediatric Dentist in Bengaluru",
      "Children's Dental Clinic in Bangalore",
      "Kids Dental Care",
      "Children's Dental Check-up"
    ],
    "heading": "Healthy Little Smiles Start Early.",
    "intro": [
      "Developing healthy oral hygiene habits during childhood helps build the foundation for lifelong dental health.",
      "At Dr. Bobby Thomas Dental & Implant Centre, pediatric dental care focuses on helping children feel comfortable during dental visits while supporting their developing teeth and gums.",
      "From first dental visits and routine examinations to preventive care, we encourage positive dental experiences for children and parents."
    ],
    "sections": [
      {
        "type": "text",
        "h": "What Is Pediatric Dentistry?",
        "p": [
          "Pediatric dentistry focuses on the oral health of infants, children and adolescents.",
          "It includes preventive dental care, examination of developing teeth, management of common dental problems and guidance for parents on maintaining children's oral hygiene."
        ]
      },
      {
        "type": "list",
        "h": "Common Pediatric Dental Services",
        "style": "check",
        "items": [
          "Children's Dental Check-ups",
          "Preventive Dental Care",
          "Cavity Assessment and Fillings",
          "Dental Hygiene Guidance",
          "Assessment of Developing Teeth",
          "Oral Health Education"
        ]
      },
      {
        "type": "list",
        "h": "When Should Your Child Visit a Dentist?",
        "items": [
          "During the eruption of the first teeth",
          "For routine oral health examinations",
          "If tooth pain or sensitivity occurs",
          "When cavities or tooth discolouration are noticed",
          "Following dental injury",
          "When parents have concerns about tooth development"
        ]
      },
      {
        "type": "list",
        "h": "Benefits of Early Dental Care",
        "style": "check",
        "items": [
          "Helps identify cavities early",
          "Supports healthy tooth development",
          "Encourages good oral hygiene habits",
          "Helps children become familiar with dental visits",
          "Provides parents with guidance on oral care"
        ]
      }
    ],
    "faqs": [
      [
        "When should a child first visit the dentist?",
        "A child's first dental visit is generally recommended by their first birthday or within six months of the first tooth appearing."
      ],
      [
        "How can I help my child maintain healthy teeth?",
        "Encourage age-appropriate brushing with fluoride toothpaste, healthy eating habits and regular dental check-ups."
      ],
      [
        "Do children need dental fillings?",
        "If a child develops tooth decay, the dentist may recommend a suitable restoration depending on the condition."
      ],
      [
        "How often should children visit the dentist?",
        "The frequency depends on the child's oral health and individual risk factors. The dentist can recommend an appropriate schedule."
      ]
    ]
  },
  "tmj-facial-pain": {
    "fullName": "TMJ & Facial Pain",
    "seoTitle": "TMJ Treatment in Bengaluru | Jaw Pain & Splint Therapy",
    "meta": "Explore TMJ assessment and treatment options in Bengaluru for jaw pain, clicking, teeth grinding and related discomfort at Dr. Bobby Thomas Dental & Implant Centre.",
    "keywords": [
      "TMJ Treatment in Bengaluru",
      "Jaw Pain Treatment in Bangalore",
      "Teeth Grinding Treatment",
      "TMJ Specialist in Bengaluru",
      "Splint Therapy"
    ],
    "heading": "Find Comfort Beyond Your Smile.",
    "intro": [
      "Jaw discomfort, clicking sounds, difficulty opening the mouth and teeth grinding can affect everyday comfort and dental health.",
      "These symptoms may be associated with temporomandibular joint (TMJ) disorders or other conditions affecting the jaw muscles and surrounding structures.",
      "At Dr. Bobby Thomas Dental & Implant Centre, we assess jaw-related concerns and explore appropriate management options based on individual clinical findings."
    ],
    "sections": [
      {
        "type": "text",
        "h": "Understanding TMJ",
        "p": [
          "The temporomandibular joints connect the lower jaw to the skull and help with activities such as speaking, chewing and opening the mouth.",
          "TMJ-related disorders may involve the joints, surrounding muscles or other structures responsible for jaw movement."
        ]
      },
      {
        "type": "list",
        "h": "Common Signs and Symptoms",
        "items": [
          "Jaw clicking or popping",
          "Jaw pain or tenderness",
          "Difficulty opening the mouth",
          "Facial muscle discomfort",
          "Teeth grinding or clenching",
          "Headaches associated with jaw muscle tension",
          "Discomfort while chewing"
        ]
      },
      {
        "type": "list",
        "h": "Possible Management Options",
        "style": "check",
        "items": [
          "Clinical TMJ Assessment",
          "Bite and Jaw Evaluation",
          "Custom Splint or Night Guard Therapy",
          "Guidance for Jaw Muscle Management",
          "Follow-up and Monitoring"
        ],
        "note": "The appropriate approach depends on the underlying cause and severity of symptoms."
      },
      {
        "type": "steps",
        "h": "How Does TMJ Assessment Work?",
        "items": [
          [
            "Consultation",
            "Discuss your symptoms and medical and dental history."
          ],
          [
            "Examination",
            "Assess jaw movement, muscles, joint function and bite."
          ],
          [
            "Diagnosis",
            "Identify possible contributing factors and determine whether further assessment is needed."
          ],
          [
            "Treatment Planning",
            "Discuss suitable management options, which may include splint therapy."
          ],
          [
            "Follow-up",
            "Review symptom progress and treatment response."
          ]
        ]
      }
    ],
    "faqs": [
      [
        "What causes jaw clicking?",
        "Jaw clicking can occur for different reasons, including changes in the movement of structures within the joint. A clinical assessment helps identify possible causes."
      ],
      [
        "Can teeth grinding cause jaw pain?",
        "Repeated clenching or grinding can contribute to muscle discomfort and may be associated with jaw symptoms."
      ],
      [
        "What is a dental night splint?",
        "A night splint is a custom-made oral appliance that may be recommended for selected patients to help manage certain grinding or clenching-related concerns."
      ],
      [
        "Can TMJ problems cause headaches?",
        "Some TMJ-related conditions may be associated with headaches or facial muscle discomfort, although headaches can have many other causes."
      ]
    ]
  },
  "dentofacial-care": {
    "fullName": "Dentofacial Care",
    "seoTitle": "Dentofacial Care in Bengaluru | Teeth, Jaw & Facial Harmony",
    "meta": "Explore dentofacial care in Bengaluru: an assessment of how your teeth, bite, jaws and facial structure work together, at Dr. Bobby Thomas Dental & Implant Centre.",
    "keywords": [
      "Dentofacial Care in Bengaluru",
      "Jaw and Bite Assessment in Bangalore",
      "Facial Aesthetics Dentist in Bengaluru",
      "Dentofacial Orthopaedics Consultation"
    ],
    "heading": "Care That Looks Beyond the Teeth.",
    "intro": [
      "Your teeth do not work alone. The way they meet, the position of your jaws and the structure of your face all influence how comfortably you chew, speak and smile.",
      "Dentofacial care looks at these parts together, so that treatment decisions consider the whole picture and not only a single tooth.",
      "At Dr. Bobby Thomas Dental & Implant Centre, we assess your teeth, gums, bite and jaw joints and explain the options that may suit your individual needs."
    ],
    "sections": [
      {
        "type": "text",
        "h": "Understanding Dentofacial Care",
        "p": [
          "Dentofacial care considers the relationship between the teeth, the supporting gums and bone, the bite, the jaw joints and the proportions of the face.",
          "A careful assessment helps your dentist understand how these parts interact and which treatments, if any, may help to improve comfort, function and the appearance of your smile."
        ]
      },
      {
        "type": "list",
        "h": "When Might You Need Dentofacial Care?",
        "items": [
          "Teeth that do not meet comfortably when you bite",
          "Jaw discomfort, clicking or difficulty opening the mouth",
          "Concerns about the alignment of the teeth and jaws",
          "Difficulty chewing or speaking comfortably",
          "Concerns about facial appearance related to the teeth or bite",
          "A wish to understand how treatment may affect your overall smile"
        ]
      },
      {
        "type": "list",
        "h": "Dentofacial Care Options",
        "style": "check",
        "items": [
          "Comprehensive Bite and Jaw Assessment",
          "Orthodontic Treatment with Braces or Clear Aligners",
          "Smile Design and Restorative Planning",
          "TMJ Assessment and Splint Therapy",
          "Coordinated Treatment Planning with Follow-up"
        ],
        "note": "The appropriate approach depends on individual clinical findings and your goals."
      },
      {
        "type": "steps",
        "h": "How Does the Treatment Work?",
        "items": [
          [
            "Consultation",
            "Discuss your concerns, expectations and medical and dental history."
          ],
          [
            "Examination",
            "Assess your teeth, gums, bite, jaw joints and facial proportions."
          ],
          [
            "Records and Imaging",
            "Photographs, digital scans or imaging may be used where appropriate to support the assessment."
          ],
          [
            "Treatment Planning",
            "Suitable options are explained, including what each may involve and the expected timeline."
          ],
          [
            "Treatment and Follow-up",
            "Care is carried out in stages, with reviews to monitor comfort and progress."
          ]
        ]
      }
    ],
    "faqs": [
      [
        "What is dentofacial care?",
        "It is an approach that considers how the teeth, bite, jaws and facial structure work together, rather than looking at each part in isolation."
      ],
      [
        "Is dentofacial care the same as orthodontics?",
        "Not exactly. Orthodontic treatment may be one part of a dentofacial plan, which can also consider the bite, the jaw joints and smile design."
      ],
      [
        "Will I need X-rays or scans?",
        "Imaging or digital records may be recommended where they help your dentist assess your condition. Your dentist will explain why they are needed."
      ],
      [
        "How do I know whether I need this?",
        "A consultation and examination help your dentist understand your concerns and explain whether any treatment is suitable for you."
      ]
    ]
  }
} as unknown as Record<string, TreatmentDetail>;

/* The clinic's treatment pages document replaces the earlier text and adds the new pages. */
export const treatmentDetails: Record<string, TreatmentDetail> = { ...earlierDetails, ...treatmentDocs };

/* `heading` to `faqs` come from the clinic's doctor profiles document */
export type DoctorDetail = { featured: boolean; bio: string[]; quals?: string[]; interests?: string[]; heading?: string; line?: string; seoTitle?: string; meta?: string; faqs?: [string, string][] };

export const doctorDetails: Record<string, DoctorDetail> = {
  "bobby-thomas": {
    "featured": true,
    "bio": [
      "Dr. Bobby Thomas is an experienced dental professional with over 30 years of advanced dentistry, dedicated to providing comprehensive dental care with an emphasis on preserving natural teeth and restoring healthy smiles.",
      "With a professional focus on dental implantology, smile rehabilitation and advanced restorative dentistry, Dr. Bobby Thomas believes in understanding each patient's dental condition before recommending a treatment approach.",
      "Clinical interests include dental implants, full-mouth rehabilitation, veneers, smile enhancement, laser dentistry and TMJ-related care."
    ],
    "quals": [
      "Bachelor of Dental Surgery (BDS)",
      "Fellow, International Congress of Oral Implantologists (FICOI)",
      "Implantology Fellowship, New York University",
      "Fellowship training in Lasers and Facial Aesthetics",
      "Fellowship training in Full-Mouth Implants and Prosthetics",
      "Fellowship training in Veneers and Smile Rehabilitation",
      "Certification in TMJ & Splint Therapy"
    ],
    "interests": [
      "Dental Implantology",
      "Full-Mouth Rehabilitation",
      "Smile Design and Rehabilitation",
      "Cosmetic and Aesthetic Dentistry",
      "Veneers and Prosthetics",
      "TMJ & Splint Therapy",
      "Laser Dentistry"
    ]
  },
  "pranav": {
    "featured": false,
    "heading": "Dr. Pranav Pradeep, Orthodontist in Bengaluru",
    "line": "Orthodontist · MDS (Orthodontics and Dentofacial Orthopaedics) · Invisalign Provider · 10 years of experience",
    "seoTitle": "Dr. Pranav Pradeep, Orthodontist & Invisalign Provider in Bengaluru",
    "meta": "Dr. Pranav Pradeep is an MDS orthodontist and Invisalign provider with 10 years’ experience, treating braces and clear aligners in Domlur and MG Road, Bengaluru.",
    "bio": [
      "Dr. Pranav Pradeep is an orthodontist at Dr. Bobby Thomas Dental & Implant Centre with 10 years of experience in straightening teeth and correcting bites. He holds an MDS in Orthodontics and Dentofacial Orthopaedics and is a certified Invisalign provider.",
      "Dr. Pranav treats children, teenagers and adults with metal braces, ceramic braces and clear aligners. He plans every case with a 3D oral scan and X-rays, looking at the teeth, jaws and face together so the result is healthy, stable and natural-looking. For children, he offers early orthodontic assessments to spot jaw and bite problems while they are still easy to guide.",
      "He believes good orthodontics starts with clear explanations. Before treatment begins, he shows each patient how their teeth are expected to move and talks them through the options, timeline and aftercare."
    ],
    "quals": [
      "MDS, Orthodontics and Dentofacial Orthopaedics",
      "Certified Invisalign Provider"
    ],
    "interests": [
      "Metal and ceramic braces",
      "Invisalign clear aligners",
      "Early orthodontic assessment for children",
      "Bite correction: overbite, underbite, crossbite and open bite",
      "Dentofacial orthopaedics and jaw growth guidance",
      "Retainers and relapse correction"
    ],
    "faqs": [
      [
        "What does an orthodontist do?",
        "An orthodontist specialises in straightening teeth and correcting bite and jaw problems with braces, aligners and other appliances."
      ],
      [
        "Is Dr. Pranav Pradeep an Invisalign provider?",
        "Yes. He is a certified Invisalign provider and plans every aligner case himself."
      ],
      [
        "Does Dr. Pranav treat children?",
        "Yes. He sees children for early orthodontic checks, usually around age 7, and treats children, teenagers and adults."
      ],
      [
        "How do I book an appointment with Dr. Pranav Pradeep?",
        "Call or WhatsApp either clinic and ask for an orthodontic consultation with Dr. Pranav."
      ]
    ]
  },
  "saad-ahmed": {
    "featured": false,
    "heading": "Dr. Saad Ahmed, Resident Dentist in Bengaluru",
    "line": "Resident Dentist · BDS · Fellowship in Endodontics · 3 years of experience",
    "seoTitle": "Dr. Saad Ahmed, Dentist (Fellowship in Endodontics), Bengaluru",
    "meta": "Dr. Saad Ahmed is a resident dentist with a fellowship in endodontics and 3 years’ experience in root canals and general dentistry in Domlur and MG Road, Bengaluru.",
    "bio": [
      "Dr. Saad Ahmed is a resident dentist at Dr. Bobby Thomas Dental & Implant Centre with 3 years of experience. He holds a BDS and a Fellowship in Endodontics, with a special interest in root canal treatment and saving natural teeth.",
      "As a resident dentist, Dr. Saad looks after patients’ everyday dental needs, including check-ups, cleanings, fillings and treatment for toothache. His endodontic training means he can diagnose and treat infected or inflamed teeth with root canal treatment, using digital X-rays and the clinic’s dental microscope for precision.",
      "Dr. Saad aims to make every visit gentle and reassuring. He takes time to explain each step, keeps treatment as comfortable as possible and makes sure patients understand how to care for their teeth afterwards."
    ],
    "quals": [
      "BDS",
      "Fellowship in Endodontics"
    ],
    "interests": [
      "Root canal treatment",
      "Check-ups and preventive care",
      "Tooth-coloured fillings",
      "Toothache and dental pain relief",
      "Teeth cleaning and scaling",
      "General dentistry for all ages"
    ],
    "faqs": [
      [
        "What is a resident dentist?",
        "A dentist based at the clinic who looks after patients’ everyday dental care and coordinates with specialists when needed."
      ],
      [
        "Does Dr. Saad Ahmed perform root canals?",
        "Yes. With his fellowship in endodontics, he performs root canal treatment to save infected teeth."
      ],
      [
        "Can I see Dr. Saad for a general check-up?",
        "Yes. He handles check-ups, cleanings, fillings and everyday dental concerns."
      ],
      [
        "How do I book an appointment with Dr. Saad Ahmed?",
        "Call or WhatsApp either clinic and ask for an appointment with Dr. Saad."
      ]
    ]
  },
  "aswathy": {
    "featured": false,
    "heading": "Dr. Aswathy Prabhu, Periodontist in Bengaluru",
    "line": "Periodontist · MDS (Periodontology) · Certificate in Oral Implantology · 4 years of experience",
    "seoTitle": "Dr. Aswathy Prabhu, Periodontist & Gum Specialist in Bengaluru",
    "meta": "Dr. Aswathy Prabhu is an MDS periodontist with 4 years’ experience treating gum disease and gum health around implants in Domlur and MG Road, Bengaluru.",
    "bio": [
      "Dr. Aswathy Prabhu is a periodontist (gum specialist) at Dr. Bobby Thomas Dental & Implant Centre with 4 years of experience. She holds an MDS in Periodontology, a Certificate in Oral Implantology and an MBA in Healthcare Management.",
      "Dr. Aswathy treats everything from bleeding gums and early gingivitis to advanced gum disease and receding gums. Her care includes deep cleaning, laser-assisted gum therapy, gum reshaping and long-term maintenance. With her training in implantology, she also looks after the health of the gums around dental implants, helping implants stay healthy for years.",
      "She believes healthy gums are the foundation of every lasting smile. She takes time to explain how gum disease develops, how it affects overall health, and the simple daily habits that keep it under control."
    ],
    "quals": [
      "MDS, Periodontology",
      "Certificate Course in Oral Implantology",
      "MBA, Healthcare Management"
    ],
    "interests": [
      "Gum disease (gingivitis and periodontitis) treatment",
      "Deep cleaning (scaling and root planing)",
      "Laser-assisted gum therapy",
      "Gum reshaping and treatment for receding gums",
      "Gum care around dental implants",
      "Periodontal maintenance"
    ],
    "faqs": [
      [
        "What is a periodontist?",
        "A dentist with specialist training in the gums and the bone that supports the teeth."
      ],
      [
        "When should I see a gum specialist?",
        "If your gums bleed, are swollen or receding, if you have persistent bad breath, or if your teeth feel loose."
      ],
      [
        "Does Dr. Aswathy treat gums around implants?",
        "Yes. With her training in oral implantology, she treats and prevents gum problems around implants."
      ],
      [
        "How do I book an appointment with Dr. Aswathy Prabhu?",
        "Call or WhatsApp either clinic and ask for a gum consultation with Dr. Aswathy."
      ]
    ]
  },
  "rajaram": {
    "featured": false,
    "heading": "Dr. Rajaram S, Endodontist in Bengaluru",
    "line": "Conservative Dentist and Endodontist · MDS · Microscopic Endodontics · 6 years of experience",
    "seoTitle": "Dr. Rajaram S, Endodontist & Microscopic Root Canal Specialist, Bengaluru",
    "meta": "Dr. Rajaram S is an MDS endodontist with 6 years’ experience in microscope root canal treatment and re-treatment in Domlur and MG Road, Bengaluru.",
    "bio": [
      "Dr. Rajaram S is a conservative dentist and endodontist at Dr. Bobby Thomas Dental & Implant Centre with 6 years of experience in saving natural teeth. He holds an MDS and specialises in microscopic endodontics: root canal treatment carried out under a dental microscope.",
      "Working under high magnification, Dr. Rajaram can find hidden canals, fine cracks and calcified roots that are easily missed with the naked eye. This precision helps him treat complex molars, redo failed root canals and keep as much healthy tooth as possible. He also restores damaged teeth with fillings, inlays and crowns once the root canal is complete.",
      "Dr. Rajaram’s focus is on comfortable, unhurried treatment. He makes sure the tooth is fully numb, explains each step, and helps nervous patients feel at ease from the first visit."
    ],
    "quals": [
      "MDS, Conservative Dentistry and Endodontics",
      "Specialist in microscopic endodontics"
    ],
    "interests": [
      "Microscope root canal treatment",
      "Root canal re-treatment",
      "Complex molars, curved and calcified canals",
      "Cracked tooth diagnosis",
      "Tooth-coloured fillings and restorations",
      "Crowns after root canal treatment"
    ],
    "faqs": [
      [
        "What is an endodontist?",
        "A dentist with specialist training in treating the inside of the tooth, mainly through root canal treatment."
      ],
      [
        "What is microscopic endodontics?",
        "Root canal treatment done under a dental microscope, which magnifies the tooth so hidden canals and cracks can be found and treated precisely."
      ],
      [
        "Does Dr. Rajaram redo old root canals?",
        "Yes. He treats root canals that have become infected again, using the microscope to find canals missed the first time."
      ],
      [
        "How do I book an appointment with Dr. Rajaram S?",
        "Call or WhatsApp either clinic and ask for a root canal consultation with Dr. Rajaram."
      ]
    ]
  },
  "amit-asudani": {
    "featured": false,
    "heading": "Dr. Amit Asudani, Orthodontics & Smile Design in Bengaluru",
    "line": "Orthodontics, Clear Aligners & Smile Design · BDS, MSc Orthodontics · 15 years of experience",
    "seoTitle": "Dr. Amit Asudani, Orthodontics, Clear Aligners & Smile Design, Bengaluru",
    "meta": "Dr. Amit Asudani has 15 years’ experience in orthodontics, clear aligners, smile design and jaw pain care at our Domlur and MG Road clinics in Bengaluru.",
    "bio": [
      "Dr. Amit Asudani brings 15 years of experience in orthodontics and smile design to Dr. Bobby Thomas Dental & Implant Centre. He holds a BDS and an MSc in Orthodontics, along with an Advanced Fellowship in Orofacial & Jaw Pain, TMD, Sleep & Airway Management.",
      "Dr. Amit focuses on clear aligner treatment and smile design, creating straighter, more balanced smiles planned around each patient’s face, lips and bite. His fellowship training means he also looks beyond the teeth, at jaw pain, clicking jaws, teeth grinding and how the bite and airway affect sleep and comfort.",
      "He combines careful digital planning with a calm, patient-first approach. Before treatment begins, he walks each patient through their 3D treatment plan, so they know exactly what to expect and how their new smile will look."
    ],
    "quals": [
      "BDS",
      "MSc, Orthodontics",
      "Advanced Fellowship in Orofacial & Jaw Pain, TMD, Sleep & Airway Management"
    ],
    "interests": [
      "Clear aligners and Invisalign",
      "Braces for teens and adults",
      "Smile design and smile makeovers",
      "Pre-wedding smile planning",
      "Jaw pain, TMD and teeth grinding",
      "Bite assessment, including its link with sleep and airway"
    ],
    "faqs": [
      [
        "Does Dr. Amit Asudani treat adults with clear aligners?",
        "Yes. He treats both adults and teenagers with clear aligners, for discreet, removable treatment."
      ],
      [
        "What is smile design?",
        "A planned smile makeover that considers the shape, size, colour and alignment of the teeth in relation to the face."
      ],
      [
        "Can Dr. Amit help with jaw pain or teeth grinding?",
        "Yes. His advanced fellowship covers jaw pain, TMD, sleep and airway, so he assesses how your bite affects your jaw and comfort."
      ],
      [
        "How do I book an appointment with Dr. Amit Asudani?",
        "Call or WhatsApp either clinic and ask for a consultation with Dr. Amit."
      ]
    ]
  },
  "romir-navaneetham": {
    "featured": false,
    "heading": "Dr. Romir Navaneetham, Implantologist & TMJ Specialist in Bengaluru",
    "line": "Implantologist & TMJ Specialist · MDS · FICOI (USA) · FTMJF · 5 years of experience",
    "seoTitle": "Dr. Romir Navaneetham, Implantologist & TMJ Specialist, Bengaluru",
    "meta": "Dr. Romir Navaneetham is an implantologist and TMJ specialist with 5 years’ experience in dental implants and jaw pain care in Domlur and MG Road, Bengaluru.",
    "bio": [
      "Dr. Romir Navaneetham is an implantologist and TMJ specialist at Dr. Bobby Thomas Dental & Implant Centre with 5 years of experience. He holds an MDS, is a Fellow of the International Congress of Oral Implantologists (FICOI, USA) and holds a fellowship in TMJ disorders (FTMJF).",
      "In implant dentistry, Dr. Romir plans and places implants using CBCT 3D imaging, from single missing teeth to multiple-tooth bridges and full-mouth rehabilitation. He is part of the clinic’s implant team, which also handles bone grafting and immediate implants.",
      "As a TMJ specialist, he treats jaw pain, clicking, locking, teeth grinding and related headaches. He starts with a careful assessment of the jaw joints, muscles and bite, and favours conservative care such as custom splints, night guards, jaw exercises and bite correction."
    ],
    "quals": [
      "MDS",
      "FICOI (USA), Fellow of the International Congress of Oral Implantologists",
      "FTMJF, Fellowship in TMJ disorders"
    ],
    "interests": [
      "Single and multiple tooth implants",
      "Full-mouth implant rehabilitation",
      "Immediate implants and bone grafting",
      "CBCT-guided implant planning",
      "TMJ and jaw pain treatment",
      "Teeth grinding, splints and night guards"
    ],
    "faqs": [
      [
        "What is an implantologist?",
        "A dentist with advanced training in planning and placing dental implants to replace missing teeth."
      ],
      [
        "What does a TMJ specialist treat?",
        "Problems with the jaw joint and jaw muscles, such as jaw pain, clicking, locking, teeth grinding and related headaches."
      ],
      [
        "Does Dr. Romir use CBCT for implant planning?",
        "Yes. Every implant case is planned with a CBCT 3D scan for safe, accurate placement."
      ],
      [
        "How do I book an appointment with Dr. Romir Navaneetham?",
        "Call or WhatsApp either clinic and ask for an implant or TMJ consultation with Dr. Romir."
      ]
    ]
  }
};

export type ClinicDetail = {
  clinicWord: string; eyebrow: string; heading: string; intro: string[]; highlights: string[];
  aboutH: string; about: string[]; keys: Pair[]; techH: string; techP: string[]; tech: string[];
  visitH: string; visit: string[];
};

export const clinicDetails = {
  "egl": {
    "clinicWord": "EGL",
    "eyebrow": "Dr. Bobby Thomas Dental & Implant Centre | EGL, Domlur",
    "heading": "Modern Dentistry. Personalised Care. A Healthier Smile.",
    "intro": [
      "Experience technology-enabled dental care at Dr. Bobby Thomas Dental & Implant Centre, located at EGL Embassy Golf Links, Domlur, Bengaluru.",
      "Our clinic combines experienced dental care with modern technologies, including laser dentistry, digital dental scanning and Scano Air AI-assisted oral health screening, to support your oral health journey."
    ],
    "highlights": [
      "30+ Years of Advanced Dentistry",
      "Laser Dentistry",
      "Digital Dental Scanning",
      "Scano Air AI-Assisted Oral Screening"
    ],
    "aboutH": "Advanced Dental Care in a Convenient Location.",
    "about": [
      "At Dr. Bobby Thomas Dental & Implant Centre, EGL, we bring together clinical experience, modern dental technology and patient-focused care.",
      "Our approach begins with understanding your dental concerns, assessing your oral health and explaining suitable treatment options.",
      "With technologies such as laser dentistry, digital dental scanning and Scano Air, our EGL clinic supports a technology-enabled dental care experience.",
      "Conveniently located within Embassy Golf Links, Domlur, our clinic is accessible to patients from Domlur, Indiranagar and nearby areas."
    ],
    "keys": [
      [
        "Modern Dental Technology",
        "Equipped with selected technologies to support dental care and oral health screening."
      ],
      [
        "Personalised Treatment Plans",
        "Dental recommendations based on individual oral health requirements."
      ],
      [
        "Technology-Assisted Screening",
        "Scano Air AI-assisted preliminary oral health screening."
      ],
      [
        "Patient-Focused Care",
        "Clear guidance to help patients understand their dental health and treatment options."
      ]
    ],
    "techH": "Discover the Technology Behind Your Dental Care.",
    "techP": [
      "Our EGL clinic features modern dental technologies that support dental assessment, selected clinical procedures and oral health awareness.",
      "Explore the technologies available at this location and learn how they can support your dental care experience."
    ],
    "visitH": "Your Journey Towards a Healthier Smile Starts Here.",
    "visit": [
      "Looking for a dental clinic in Domlur or near Embassy Golf Links?",
      "Visit Dr. Bobby Thomas Dental & Implant Centre, EGL, for a personalised dental consultation and explore suitable treatment options supported by modern dental technology.",
      "You can also enquire about Scano Air AI-assisted oral health screening and understand how it can support your oral health awareness."
    ],
    "tech": [
      "laser",
      "scan",
      "scano"
    ]
  },
  "magrath": {
    "clinicWord": "Garuda Mall",
    "eyebrow": "Dr. Bobby Thomas Dental & Implant Centre | Magrath Road, Bengaluru",
    "heading": "Advanced Dental Care, Closer to You.",
    "intro": [
      "Discover a modern approach to dental care at Dr. Bobby Thomas Dental & Implant Centre, located opposite Garuda Mall on Magrath Road, Bengaluru.",
      "Our clinic brings together experienced dental care and modern technology, including laser dentistry, digital dental scanning and dental microscope technology, to support personalised treatment planning and comprehensive oral healthcare."
    ],
    "highlights": [
      "30+ Years of Advanced Dentistry",
      "Laser Dentistry",
      "Digital Dental Scanning",
      "Dental Microscope Technology"
    ],
    "aboutH": "Thoughtful Dental Care in the Heart of Bengaluru.",
    "about": [
      "At Dr. Bobby Thomas Dental & Implant Centre, Magrath Road, we believe that good dentistry begins with understanding every patient's individual needs.",
      "Our clinic combines clinical experience with modern dental technology to support the assessment, planning and delivery of appropriate dental care.",
      "From routine dental consultations to restorative, cosmetic and advanced dental procedures, our focus is on preserving natural teeth wherever clinically appropriate and helping patients make informed decisions about their oral health.",
      "Conveniently located opposite Garuda Mall, our clinic is accessible to patients from MG Road, Ashok Nagar, Richmond Road and nearby areas."
    ],
    "keys": [
      [
        "Technology-Enabled Dentistry",
        "Modern dental equipment to support selected dental procedures and treatment planning."
      ],
      [
        "Personalised Treatment Plans",
        "Recommendations based on individual dental conditions and clinical assessment."
      ],
      [
        "Conservative Dental Approach",
        "A focus on preserving natural teeth wherever clinically appropriate."
      ],
      [
        "Patient-Focused Care",
        "Clear communication and guidance throughout your dental journey."
      ]
    ],
    "techH": "Technology That Supports Better Dental Care.",
    "techP": [
      "Our Garuda Mall clinic is equipped with modern dental technology designed to support dental assessment, treatment planning and selected clinical procedures.",
      "Explore the technologies available at this location and understand how they contribute to your dental care experience."
    ],
    "visitH": "Your Smile Deserves the Right Care.",
    "visit": [
      "Looking for a dental clinic near Garuda Mall, Magrath Road or Ashok Nagar?",
      "Visit Dr. Bobby Thomas Dental & Implant Centre for a personalised consultation and explore suitable dental care options supported by modern dental technology.",
      "Our clinic is conveniently located opposite Garuda Mall, making it accessible to patients from nearby areas of Bengaluru."
    ],
    "tech": [
      "laser",
      "scan",
      "microscope"
    ]
  }
} as unknown as Record<string, ClinicDetail>;

export type Technology = {
  name: string; tag?: string; card: string; heading: string; p: string[];
  steps?: [heading: string, steps: Pair[]]; lists?: [heading: string, items: string[]][]; disclaimer?: string;
};

export const technologies = {
  "laser": {
    "name": "Laser Dentistry",
    "card": "Dental laser technology may be used in selected procedures to support targeted treatment, depending on your dental condition and clinical assessment.",
    "heading": "Precision and Care with Laser Dentistry.",
    "p": [
      "Dental laser technology uses focused light energy in selected dental procedures. Depending on the treatment required, laser systems may be used to work on specific areas of soft or hard oral tissues.",
      "At our {clinic} clinic, dental laser technology is available to support selected procedures based on the dentist's clinical assessment."
    ],
    "lists": [
      [
        "How Laser Dentistry May Be Used",
        [
          "Selected soft-tissue dental procedures.",
          "Procedures involving gum tissues, where clinically appropriate.",
          "Targeted treatment as part of an individual dental care plan."
        ]
      ],
      [
        "Key Considerations",
        [
          "The suitability of laser-assisted treatment depends on the dental condition.",
          "Not every dental procedure requires laser technology.",
          "Your dentist will explain the available treatment options and recommend an appropriate approach."
        ]
      ]
    ]
  },
  "scan": {
    "name": "Digital Dental Scanning",
    "card": "Digital scanning captures digital records of your teeth and oral structures to support dental assessment and treatment planning.",
    "heading": "A Digital Approach to Understanding Your Smile.",
    "p": [
      "Digital dental scanning uses an intraoral scanner to capture images of your teeth and oral structures, creating a digital representation of your mouth.",
      "These digital records help the dental team review relevant details and support treatment planning for procedures where digital scans are required.",
      "The scanning process is carried out using a handheld scanner that captures the required areas of your mouth."
    ],
    "steps": [
      "How Digital Dental Scanning Works",
      [
        [
          "Scan",
          "The dentist or dental team uses an intraoral scanner to capture images of your teeth."
        ],
        [
          "Digital Capture",
          "The scanner creates a digital representation of the scanned areas."
        ],
        [
          "Review",
          "The dental team reviews the digital records."
        ],
        [
          "Treatment Planning",
          "The records may be used to support planning for suitable dental procedures."
        ]
      ]
    ],
    "lists": [
      [
        "Key Benefits",
        [
          "Digital capture of teeth and oral structures.",
          "Supports visual review of scanned areas.",
          "Helps with treatment planning where digital records are required.",
          "Reduces reliance on traditional physical impressions for suitable procedures."
        ]
      ]
    ]
  },
  "scano": {
    "name": "Scano Air",
    "tag": "Know Your Mouth. Understand Your Smile.",
    "card": "AI-powered contactless oral health screening that captures images and provides a digital screening report.",
    "heading": "Know Your Mouth. Understand Your Smile.",
    "p": [
      "Scano Air is an AI-powered, contactless oral health screening technology available at our EGL clinic.",
      "It captures images of your mouth and uses artificial intelligence to analyse supported visible dental and oral health indicators.",
      "Your digital screening report can be delivered directly to your WhatsApp, helping you understand the preliminary screening findings and discuss them with your dentist."
    ],
    "steps": [
      "How Scano Air Works",
      [
        [
          "Scan",
          "Follow the on-screen instructions to capture images of your upper teeth, lower teeth and front biting position."
        ],
        [
          "AI Analysis",
          "The system analyses the captured images for supported oral health indicators."
        ],
        [
          "Receive Your Report",
          "Your digital AI screening report is sent to your WhatsApp."
        ],
        [
          "Consult Your Dentist",
          "Discuss the findings with a qualified dentist, who can assess your oral health clinically and recommend appropriate care."
        ]
      ]
    ],
    "lists": [
      [
        "Key Benefits",
        [
          "Contactless image capture.",
          "AI-assisted preliminary oral health screening.",
          "Easy-to-understand digital screening findings.",
          "Digital report delivery through WhatsApp.",
          "Helps improve awareness of visible oral health indicators."
        ]
      ]
    ],
    "disclaimer": "Scano Air provides AI-assisted preliminary screening and is not a definitive dental diagnosis. AI findings require professional clinical assessment. A normal report does not rule out all oral diseases."
  },
  "microscope": {
    "name": "Dental Microscope",
    "card": "Dental microscope technology provides magnified visualisation to help dentists examine specific areas during selected dental procedures.",
    "heading": "See the Details with Dental Microscope Technology.",
    "p": [
      "A dental microscope is an advanced clinical instrument that provides magnified visualisation of teeth and surrounding structures during selected dental procedures.",
      "By offering a closer view of the treatment area, microscope technology helps dentists examine fine details that may be difficult to see with the naked eye.",
      "At our Garuda Mall clinic, dental microscope technology is available to support selected procedures based on the dentist's clinical assessment."
    ],
    "steps": [
      "How Dental Microscope Technology Supports Treatment",
      [
        [
          "Magnified Visualisation",
          "Provides a closer view of the treatment area."
        ],
        [
          "Detailed Examination",
          "Helps the dentist examine fine dental structures."
        ],
        [
          "Guided Procedures",
          "Supports selected procedures that require detailed visualisation."
        ],
        [
          "Clinical Assessment",
          "Helps the dentist work with a clearer view of the relevant area."
        ]
      ]
    ],
    "lists": [
      [
        "Key Benefits",
        [
          "Magnified view of the treatment area.",
          "Better visualisation of fine details.",
          "Supports selected precision-focused dental procedures.",
          "Helps the dentist examine complex dental areas."
        ]
      ]
    ]
  }
} as unknown as Record<string, Technology>;
