import { Steps } from "@/components/shared/Steps";
import type { Section } from "@/lib/content";

const pad = (n: number) => String(n).padStart(2, "0");

export const sectionHeading = (s: Section) => (s.type === "pair" ? "Understanding the Treatment" : s.h);

export function SectionBody({ section: s }: { section: Section }) {
  switch (s.type) {
    case "mixed":
      return <>{s.blocks.map((block, i) => <SectionBody section={block} key={i} />)}</>;
    case "table":
      return (
        <div className="tp-table" data-reveal="" tabIndex={0} role="region" aria-label={s.h || "Comparison"}>
          <table>
            <thead><tr>{s.head.map((cell, i) => <th scope="col" key={i}>{cell}</th>)}</tr></thead>
            <tbody>
              {s.rows.map((row, i) => (
                <tr key={i}>{row.map((cell, j) => (j === 0 ? <th scope="row" key={j}>{cell}</th> : <td key={j}>{cell}</td>))}</tr>
              ))}
            </tbody>
          </table>
        </div>
      );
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
