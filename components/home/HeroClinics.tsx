import Link from "next/link";
import { clinics } from "@/lib/site";

export function HeroClinics() {
  return (
    <nav className="hs-clinics" aria-label="Our clinics">
      {clinics.map((c) => (
        <Link className="hs-clinic" href={`/clinics/${c.id}`} key={c.id}>
          <small>{c.areas.slice(0, 2).join(" · ")}</small>
          <b>{c.name}</b>
          <span className="go">View clinic →</span>
        </Link>
      ))}
    </nav>
  );
}
