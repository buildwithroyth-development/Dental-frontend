import { Fragment } from "react";
import Link from "next/link";
import { absolute, siteUrl } from "@/lib/seo";
import { BackLink } from "./BackLink";
import { JsonLd } from "./JsonLd";

/** Back link and breadcrumb trail. Home is added at the start; the last entry is the current page. */
export function Crumbs({ trail = [], current }: { trail?: [label: string, href: string][]; current: string }) {
  const links: (readonly [string, string])[] = [["Home", "/"], ...trail];
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      <BackLink href={links[links.length - 1][1]} />
      {links.map(([label, href]) => (
        <Fragment key={href}>
          <Link href={href}>{label}</Link>
          <span aria-hidden="true">/</span>
        </Fragment>
      ))}
      <span aria-current="page">{current}</span>
      {siteUrl && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [...links, [current, ""] as const].map(([name, href], i) => ({
              "@type": "ListItem",
              position: i + 1,
              name,
              item: href ? absolute(href) : undefined,
            })),
          }}
        />
      )}
    </nav>
  );
}
