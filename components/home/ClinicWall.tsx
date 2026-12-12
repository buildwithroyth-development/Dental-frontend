"use client";

import { useState } from "react";
import Image from "next/image";
import { images } from "@/lib/images";

const rows: [photo: string, alt: string][][] = [
  [
    ["clinic/reception", "Reception desk at the clinic"],
    ["clinic/treatment-room", "Treatment room"],
    ["clinic/lounge", "Patient lounge"],
    ["clinic/dentist-at-work-1", "A dentist treating a patient"],
    ["clinic/waiting-hall", "Waiting hall"],
    ["clinic/patient-education", "Patient education area at the clinic"],
  ],
  [
    ["clinic/waiting-scano", "Waiting area with the Scano Air kiosk"],
    ["clinic/founder-reception", "At the clinic reception"],
    ["tech/dental-microscope", "Dental microscope"],
    ["clinic/dentist-at-work-2", "Treatment in progress"],
    ["clinic/waiting-chairs", "Waiting area seating"],
    ["clinic/patient-education-room", "Patient education room seating"],
    ["tech/laser", "Dental and aesthetic laser"],
  ],
];

/* Two rows of clinic photographs travelling in opposite directions on a slight slant. */
export function ClinicWall() {
  const [paused, setPaused] = useState(false);
  return (
    <section className={paused ? "wall paused" : "wall"} aria-label="Photographs of our clinics">
      <div className="wall-slant">
        {rows.map((row, r) => (
          <div className="wall-row" key={r}>
            {/* the second copy makes the loop seamless and is hidden from assistive tech */}
            {[0, 1].map((copy) => (
              <ul aria-hidden={copy === 1 || undefined} key={copy}>
                {row.map(([photo, alt]) => (
                  <li key={photo}>
                    <Image src={images[photo]} alt={copy ? "" : alt} fill sizes="340px" />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        ))}
      </div>
      <button className="wall-pause" type="button" aria-label={paused ? "Play the moving photographs" : "Pause the moving photographs"} aria-pressed={paused} onClick={() => setPaused(!paused)}>
        <svg viewBox="0 0 14 14" aria-hidden="true"><path fill="currentColor" d={paused ? "M3 1.5l9 5.5-9 5.5z" : "M3 2h3v10H3zM8 2h3v10H8z"} /></svg>
      </button>
    </section>
  );
}
