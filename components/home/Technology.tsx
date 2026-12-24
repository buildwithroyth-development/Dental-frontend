import Link from "next/link";
import { Shapes } from "@/components/shared/Shapes";
import { SplitWords } from "@/components/shared/SplitWords";
import { Photo } from "@/components/shared/Photo";
import { featuredTechnologies } from "@/lib/technology";

export function Technology() {
  return (
    <section className="section" id="technology" aria-labelledby="tech-h">
      <Shapes name="technology" />
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow" data-reveal="">ADVANCED CARE</span>
          <h2 id="tech-h" className="split h2" data-reveal="">
            <SplitWords>Technology <span className="em">We Use.</span></SplitWords>
          </h2>
        </div>
        <div className="tb" data-reveal="">
          {featuredTechnologies.map((t, i) => (
            <Link className="tb-tile" href={`/technology/${t.id}`} key={t.id} aria-label={t.name}>
              <Photo name={t.image} alt="" sizes={i === 0 ? "(max-width: 899px) 100vw, 50vw" : "(max-width: 899px) 50vw, 25vw"} />
              <span className="tb-n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              <span className="tb-txt">
                {t.tag && <small>{t.tag}</small>}
                <b>{t.name}</b>
                {i === 0 && <span>{t.summary}</span>}
              </span>
              <span className="tb-go" aria-hidden="true">→</span>
            </Link>
          ))}
          <Link className="tb-tile tb-all" href="/technology">
            <span className="tb-txt"><small>{featuredTechnologies.length} technologies</small><b>See all our technology</b></span>
            <span className="tb-go" aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
