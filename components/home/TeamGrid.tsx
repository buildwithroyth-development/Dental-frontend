import Image from "next/image";
import Link from "next/link";
import { doctors } from "@/lib/site";
import { images } from "@/lib/images";

const initials = (name: string) =>
  name.replace("Dr. ", "").split(" ").map((w) => w[0]).join("").slice(0, 2);

export function TeamGrid() {
  return (
    <div className="team-grid fig-grid">
      {doctors.map((d) => {
        const label = `${d.name}, ${d.role}`;
        return (
          <Link className="dcard fig" data-reveal="" href={`/doctors/${d.id}`} key={d.id}>
            <span className="fig-img">
              {d.photo ? (
                <Image
                  src={images[d.photo]}
                  alt={label}
                  sizes="(max-width: 699px) 50vw, (max-width: 999px) 33vw, 220px"
                />
              ) : (
                <span className="fig-mono" role="img" aria-label={label}>{initials(d.name)}</span>
              )}
            </span>
            <span className="fig-info"><b>{d.name}</b></span>
          </Link>
        );
      })}
    </div>
  );
}
