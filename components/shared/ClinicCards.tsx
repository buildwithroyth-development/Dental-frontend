import Link from "next/link";
import { clinics, site } from "@/lib/site";
import { Photo } from "./Photo";

/** `listing` is the clinics page, where each name is a second-level heading. */
export function ClinicCards({ listing }: { listing?: boolean }) {
  const Heading = listing ? "h2" : "h3";
  return (
    <div className="locs">
      {clinics.map((c, i) => (
        <article className="card loc" data-reveal="" key={c.id}>
          <Photo name={`clinic-${c.id}`} alt={c.label} uncover delay={`${i * 140}ms`} />
          <div className="body">
            <Heading className={listing ? "loc-name" : undefined}>{c.name}</Heading>
            <address>{c.address}</address>
            <ul className="chips" style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {c.tech.map((name) => <li className="chip" key={name}>{name}</li>)}
            </ul>
            <p className="muted" style={{ fontSize: ".88rem" }}>Nearby: {c.areas.join(", ")}</p>
            <div className="actions">
              <Link className="btn btn-sm" href={`/clinics/${c.id}`}>View clinic</Link>
              <a className="btn btn-ghost btn-sm" href={c.map} target="_blank" rel="noopener noreferrer">Directions</a>
              <a className="btn btn-ghost btn-sm" href={site.phoneHref}>{site.phone}</a>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
