import Link from "next/link";
import { doctors } from "@/lib/site";
import { DoctorPortrait } from "./DoctorPortrait";

/** Every doctor on the same card, Dr. Bobby Thomas first. `exclude` leaves one out on their own profile page. */
export function TeamGrid({ exclude }: { exclude?: string }) {
  return (
    <ul className="docs">
      {doctors.filter((d) => d.id !== exclude).map((d) => (
        <li data-reveal="" key={d.id}>
          <Link className="doc-card" href={`/doctors/${d.id}`}>
            <span className="doc-photo">
              <DoctorPortrait doctor={d} sizes="(max-width: 799px) 50vw, (max-width: 1023px) 33vw, 290px" />
            </span>
            <h3 className="dn">{d.name}</h3>
            <span className="dr">{d.role ?? d.profession ?? "Dentist"}</span>
            {d.degree && <span className="dq">{d.degree}</span>}
          </Link>
        </li>
      ))}
    </ul>
  );
}
