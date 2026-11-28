import { Steps } from "@/components/shared/Steps";
import type { Section } from "@/lib/content";

const pad = (n: number) => String(n).padStart(2, "0");

/** Short index label, derived from the kind of section. */
export function sectionLabel(s: Section) {
  if (s.type === "text" || s.type === "pair") return "Overview";
  if (s.type === "steps") return "How it works";
  if (s.type === "options") return "Treatment options";
  if (s.style === "check") return /benefit/i.test(s.h) ? "Benefits" : "Services";
  return /sign|symptom/i.test(s.h) ? "Signs to look for" : "When you might need it";
}

export const sectionHeading = (s: Section) => (s.type === "pair" ? "Understanding the Treatment" : s.h);

export function SectionBody({ section: s }: { section: Section }) {
  switch (s.type) {
    case "text":
      return s.p.map((text, i) => <p className={i ? "p-more" : "p-lead"} data-reveal="" key={text}>{text}</p>);
    case "pair":
      return (
        <div className="opts">
          {s.items.map(([title, paragraphs]) => (
            <article className="opt" data-reveal="" key={title}>
              <h3>{title}</h3>
              {paragraphs.map((text) => <p key={text}>{text}</p>)}
            </article>
          ))}
        </div>
      );
    case "list":
      return (
        <>
          <ul className={s.style === "check" ? "sym check" : "sym"}>
            {s.items.map((item) => <li data-reveal="" key={item}>{item}</li>)}
          </ul>
          {s.note && <p className="tp-note" data-reveal="">{s.note}</p>}
        </>
      );
    case "options":
      return (
        <div className="opts">
          {s.items.map(([title, text], i) => (
            <article className="opt" data-reveal="" key={title}>
              <span className="num">{pad(i + 1)}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      );
    case "steps":
      return <Steps items={s.items} />;
  }
}
