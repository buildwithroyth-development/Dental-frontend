import { dentalArt, type DentalArt } from "@/lib/dental-art";
import { clinics, doctors, treatments } from "@/lib/site";

const figures: { art: DentalArt; value: number; suffix?: string; label: string }[] = [
  { art: "tooth", value: 30, suffix: "+", label: "Years of Advanced Dentistry" },
  { art: "mirror", value: doctors.length, label: "Doctors" },
  { art: "implant", value: treatments.length, label: "Areas of Treatment" },
  { art: "smile", value: clinics.length, label: "Clinics in Bengaluru" },
];

/* A solid crimson band: each drawing traces itself while its figure counts up. */
export function Figures() {
  return (
    <section className="figures" aria-label="The clinic in figures">
      <ul className="wrap">
        {figures.map((f, i) => (
          <li data-reveal="" key={f.label} style={{ transitionDelay: `${i * 90}ms` }}>
            <svg viewBox="0 0 100 100" aria-hidden="true" dangerouslySetInnerHTML={{ __html: dentalArt[f.art] }} />
            <p className="n"><span data-count={f.value}>{f.value}</span>{f.suffix && <sup>{f.suffix}</sup>}</p>
            <p className="l">{f.label}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
