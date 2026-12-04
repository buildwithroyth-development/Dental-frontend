import Link from "next/link";
import { clinics } from "@/lib/site";
import { Photo } from "./Photo";

/** The two clinics as pins on one gold route, above two photographs that widen when chosen.
    `listing` is the clinics page, where each name is a second-level heading. */
export function ClinicCards({ listing }: { listing?: boolean }) {
  const Heading = listing ? "h2" : "h3";
  return (
    <div className="cstage" data-reveal="">
      <div className="croute">
        <svg viewBox="0 0 1000 80" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 62 C 120 62, 150 24, 250 24 S 400 70, 500 56 S 640 24, 750 24 S 880 62, 1000 62" />
        </svg>
        {clinics.map((c) => (
          <Link className="cpin" href={`/clinics/${c.id}`} key={c.id}>
            <svg viewBox="0 0 24 32" aria-hidden="true"><path d="M12 1C5.9 1 1 5.8 1 11.800 1 20 12 31 12 31s11-11 11-19.200C23 5.800 18.100 1 12 1z" /><circle cx="12" cy="12" r="4" /></svg>
            <span>{c.name}</span>
          </Link>
        ))}
      </div>
      <div className="cpanels">
        {clinics.map((c, i) => (
          <article className="cpanel" key={c.id}>
            <Photo name={`clinic-${c.id}`} alt={c.label} sizes="(max-width: 899px) 100vw, 60vw" />
            <span className="cnum" aria-hidden="true">0{i + 1}</span>
            <div className="cplate">
              <Heading>{c.name}</Heading>
              <address>{c.address}</address>
              <div className="cmore">
                <div>
                  <ul>{c.tech.map((name) => <li key={name}>{name}</li>)}</ul>
                  <p>Nearby: {c.areas.join(", ")}</p>
                </div>
              </div>
              <div className="actions">
                <Link className="btn btn-sm" href={`/clinics/${c.id}`}>View clinic</Link>
                <a className="btn btn-ghost btn-sm" href={c.map} target="_blank" rel="noopener noreferrer">Directions</a>
                <a className="btn btn-ghost btn-sm" href={c.phoneHref}>{c.phone}</a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
