import Link from "next/link";
import { featuredTechnologies } from "@/lib/technology";
import { Photo } from "./Photo";

/** Photo cards that open each technology's page. `exclude` leaves out the page being read. */
export function TechnologyCards({ exclude }: { exclude?: string }) {
  const list = featuredTechnologies.filter((t) => t.id !== exclude);
  return (
    <div className={list.length === 2 ? "rel-grid tech-cards two" : "rel-grid tech-cards"}>
      {list
        .map((t) => (
          <Link className="rc" href={`/technology/${t.id}`} data-reveal="" key={t.id}>
            <Photo name={t.image} alt="" sizes="(max-width: 759px) 100vw, 33vw" />
            <div className="txt">
              {t.tag && <span className="rc-tag">{t.tag}</span>}
              <h3>{t.name}<span aria-hidden="true">→</span></h3>
              <p>{t.summary}</p>
            </div>
          </Link>
        ))}
    </div>
  );
}
