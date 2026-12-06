import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

/** `full` shows the whole logo (footer); otherwise the hand-and-tooth mark beside the name. */
export function Brand({ label, full }: { label?: string; full?: boolean }) {
  return (
    <Link className={full ? "brand brand-full" : "brand"} href="/" aria-label={label ?? `${site.name}, home`}>
      {full ? (
        <Image className="brand-logo" src="/logo.svg" width={368} height={230} alt="" unoptimized />
      ) : (
        <>
          <Image className="brand-mark" src="/logo-mark.svg" width={186} height={168} alt="" unoptimized />
          <span>
            <b>Dr. Bobby Thomas</b>
            <small>Dental &amp; Implant Centre</small>
          </span>
        </>
      )}
    </Link>
  );
}
