import Link from "next/link";
import { featuredTechnologies } from "@/lib/technology";
import { Photo } from "./Photo";

/**
 * Photo tiles that open each technology's page.
 * `featured` makes the first tile large, `showAll` ends the grid with a link to /technology,
 * and `exclude` leaves out the page being read.
 */
export function TechnologyCards({ exclude, featured = false, showAll = false, bookCta = false }: { exclude?: string; featured?: boolean; showAll?: boolean; bookCta?: boolean }) {
  const list = featuredTechnologies.filter((t) => t.id !== exclude);
  const cls = ["tb", featured ? "tb-feat" : "tb-flat", showAll || bookCta ? "tb-has-all" : ""].filter(Boolean).join(" ");
  return (
    <div className={cls} data-reveal="">
      {list.map((t, i) => (
        <Link className="tb-tile" href={`/technology/${t.id}`} key={t.id} aria-label={t.name}>
          <Photo name={t.image} alt="" sizes={featured && i === 0 ? "(max-width: 899px) 100vw, 50vw" : "(max-width: 899px) 50vw, 25vw"} />
          <span className="tb-n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
          <span className="tb-txt">
            {t.tag && <small>{t.tag}</small>}
            <b>{t.name}</b>
            {featured && i === 0 && <span>{t.summary}</span>}
          </span>
          <span className="tb-go" aria-hidden="true">→</span>
        </Link>
      ))}
      {bookCta && (
        <Link className="tb-tile tb-all" href="/contact">
          <span className="tb-txt"><small>Seen one you need?</small><b>Book a consultation</b></span>
          <span className="tb-go" aria-hidden="true">→</span>
        </Link>
      )}
      {showAll && (
        <Link className="tb-tile tb-all" href="/technology">
          <span className="tb-txt"><small>{list.length} technologies</small><b>See all our technology</b></span>
          <span className="tb-go" aria-hidden="true">→</span>
        </Link>
      )}
    </div>
  );
}
