import Link from "next/link";
import { site } from "@/lib/site";

function BrandMark() {
  return (
    <svg className="brand-mark" viewBox="0 0 40 40" aria-hidden="true">
      <rect width="40" height="40" rx="12" fill="#14264A" />
      <path d="M14 9c-3.3 0-5.5 2.5-5.5 6 0 3.3 1.4 5.2 1.9 9 .7 4.1 1.4 8.2 3.6 8.2 2 0 1.8-6.8 4.1-6.8h3.8c2.3 0 2.1 6.8 4.1 6.8 2.2 0 2.9-4.1 3.6-8.2.5-3.8 1.9-5.7 1.9-9 0-3.5-2.2-6-5.5-6-1.9 0-2.9 1.1-5.5 1.1S15.9 9 14 9z" fill="#FFFBF2" />
      <path d="M27.5 5.5l.9 2.3 2.3.9-2.3.9-.9 2.3-.9-2.3-2.3-.9 2.3-.9z" fill="#C9A45C" />
    </svg>
  );
}

export function Brand({ label }: { label?: string }) {
  return (
    <Link className="brand" href="/" aria-label={label ?? `${site.name}, home`}>
      <BrandMark />
      <span>
        <b>Dr. Bobby Thomas</b>
        <small>Dental &amp; Implant Centre</small>
      </span>
    </Link>
  );
}
