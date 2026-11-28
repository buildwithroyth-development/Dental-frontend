import Image from "next/image";
import { images } from "@/lib/images";
import type { Doctor } from "@/lib/site";

const initials = (name: string) =>
  name.replace("Dr. ", "").split(" ").map((w) => w[0]).join("").slice(0, 2);

/** Free-standing doctor cut-out, or initials until a photograph is supplied. */
export function DoctorPortrait({ doctor, sizes, priority }: { doctor: Doctor; sizes: string; priority?: boolean }) {
  const label = [doctor.name, doctor.role].filter(Boolean).join(", ");
  return (
    <span className="fig-img">
      {doctor.photo ? (
        <Image src={images[doctor.photo]} alt={label} sizes={sizes} priority={priority} />
      ) : (
        <span className="fig-mono" role="img" aria-label={label}>{initials(doctor.name)}</span>
      )}
    </span>
  );
}
