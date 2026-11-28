import { Fragment } from "react";
import Link from "next/link";

/** Breadcrumb trail. Home is added at the start; the last entry is the current page. */
export function Crumbs({ trail = [], current }: { trail?: [label: string, href: string][]; current: string }) {
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      {[["Home", "/"] as const, ...trail].map(([label, href]) => (
        <Fragment key={href}>
          <Link href={href}>{label}</Link>
          <span aria-hidden="true">/</span>
        </Fragment>
      ))}
      <span aria-current="page">{current}</span>
    </nav>
  );
}
