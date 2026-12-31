import type { ReactNode } from "react";
import { Crumbs } from "./Crumbs";
import { SplitWords } from "./SplitWords";

type Props = { crumb: string; title: ReactNode; leads: string[] };

/** Opening block of the listing pages. */
export function PageHero({ crumb, title, leads }: Props) {
  return (
    <section className="page-hero">
      <div className="wrap">
        <Crumbs current={crumb} />
        <div className="ph-grid">
          <div>
            <h1 className="split"><SplitWords>{title}</SplitWords></h1>
          </div>
          <div className="ph-leads">
            {leads.map((text) => <p className="lead" data-reveal="" key={text}>{text}</p>)}
          </div>
        </div>
      </div>
    </section>
  );
}
