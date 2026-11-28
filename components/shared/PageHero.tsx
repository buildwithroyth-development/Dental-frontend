import type { ReactNode } from "react";
import { Crumbs } from "./Crumbs";
import { SmileArc } from "./SmileArc";
import { SplitWords } from "./SplitWords";

type Props = { crumb: string; eyebrow: string; title: ReactNode; leads: string[] };

/** Opening block of the listing pages. */
export function PageHero({ crumb, eyebrow, title, leads }: Props) {
  return (
    <section className="page-hero">
      <div className="wrap">
        <Crumbs current={crumb} />
        <span className="eyebrow" data-reveal="">{eyebrow}</span>
        <h1 className="split"><SplitWords>{title}</SplitWords></h1>
        <SmileArc />
        {leads.map((text) => <p className="lead" data-reveal="" key={text}>{text}</p>)}
      </div>
    </section>
  );
}
