import Image from "next/image";
import Link from "next/link";
import { Shapes } from "@/components/shared/Shapes";
import { images } from "@/lib/images";
import { treatments } from "@/lib/site";

const pad = (n: number) => String(n).padStart(2, "0");

/** Every treatment, numbered. On wide screens the active row's photo shows in a sticky panel. */
export function TreatmentIndex() {
  return (
    <section className="tr-index" aria-label="All treatments">
      <Shapes name="treatmentsIndex" />
      <div className="wrap tr-index-grid">
        <aside className="tr-panel" aria-hidden="true">
          <div className="tr-panel-in">
            <p className="tr-num"><b>01</b><span>/ {pad(treatments.length)}</span></p>
            <div className="tr-shots">
              {treatments.map((t, i) => (
                <div className={i ? "tr-shot" : "tr-shot on"} key={t.id}>
                  <Image src={images[`treat-${t.id}`]} alt="" sizes="(max-width: 999px) 1px, 520px" />
                </div>
              ))}
            </div>
            <div className="tr-bar"><i /></div>
          </div>
        </aside>
        <ol className="tr-list">
          {treatments.map((t, i) => (
            <li className="tr-row" key={t.id}>
              <Link href={`/treatments/${t.id}`}>
                <span className="n">{pad(i + 1)}</span>
                <h2>{t.name}</h2>
                <span className="go">
                  <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <span className="thumb" aria-hidden="true">
                  <Image src={images[`treat-${t.id}`]} alt="" sizes="(max-width: 999px) 88px, 1px" />
                </span>
                <p>{t.short}</p>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
