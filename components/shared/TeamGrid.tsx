import type { CSSProperties } from "react";
import Link from "next/link";
import { doctors } from "@/lib/site";
import { DoctorPortrait } from "./DoctorPortrait";

/** The doctors standing in a row. `exclude` leaves one out on their own profile page. */
export function TeamGrid({ exclude }: { exclude?: string }) {
  const team = doctors.filter((d) => d.id !== exclude);
  return (
    <div className="team-grid fig-grid" style={exclude ? ({ "--n": team.length } as CSSProperties) : undefined}>
      {team.map((d) => (
        <Link className="dcard fig" data-reveal="" href={`/doctors/${d.id}`} key={d.id}>
          <DoctorPortrait doctor={d} sizes="(max-width: 699px) 50vw, (max-width: 999px) 33vw, 220px" />
          <span className="fig-info"><b>{d.name}</b></span>
        </Link>
      ))}
    </div>
  );
}
