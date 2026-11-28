import type { CSSProperties } from "react";

/* Soft background shapes. The set letter picks their placement (see fx.css);
   each shape is [classes, drift duration, drift delay]. */
type Section = { set: "a" | "b" | "c" | "d"; shapes: [string, string, string][] };

const sections = {
  about: { set: "a", shapes: [["dia", "20s", "-3s"], ["band rose b", "24s", "-8s"], ["tri deep c", "17s", "-1s"]] },
  wedding: { set: "b", shapes: [["sq soft", "21s", "-5s"], ["dia b", "18s", "-2s"], ["band deep c", "26s", "-9s"]] },
  treatments: { set: "c", shapes: [["dia soft", "19s", "-4s"], ["sq rose b", "23s", "-7s"], ["band c", "25s", "-1s"]] },
  doctors: { set: "d", shapes: [["tri rose", "22s", "-6s"], ["dia deep b", "17s", "-3s"], ["bowl c", "24s", "-10s"]] },
  why: { set: "a", shapes: [["sq soft b", "20s", "-2s"], ["band", "22s", "-8s"], ["dia rose c", "16s", "-5s"]] },
  safety: { set: "b", shapes: [["bowl rose", "23s", "-4s"], ["dia b", "19s", "-6s"], ["band deep c", "27s", "-1s"]] },
  gallery: { set: "c", shapes: [["tri", "21s", "-7s"], ["sq deep b", "18s", "-2s"], ["band soft c", "25s", "-5s"]] },
  reviews: { set: "d", shapes: [["dia rose", "20s", "-3s"], ["sq b", "22s", "-9s"], ["bowl soft c", "26s", "-4s"]] },
  locations: { set: "a", shapes: [["tri soft", "19s", "-2s"], ["band rose b", "23s", "-6s"], ["dia deep c", "17s", "-8s"]] },
  faq: { set: "b", shapes: [["sq rose", "22s", "-5s"], ["dia soft b", "18s", "-1s"], ["band c", "24s", "-7s"]] },
  final: { set: "d", shapes: [["dia", "21s", "-2s"], ["tri soft b", "18s", "-6s"], ["bowl rose c", "25s", "-3s"]] },
  treatmentsHero: { set: "b", shapes: [["dia soft", "21s", "-4s"], ["sq rose b", "18s", "-2s"], ["band deep c", "26s", "-9s"]] },
  treatmentsIndex: { set: "c", shapes: [["tri rose", "20s", "-3s"], ["dia b", "17s", "-6s"], ["band soft c", "25s", "-1s"]] },
  aboutHero: { set: "b", shapes: [["dia soft", "21s", "-4s"], ["sq rose b", "18s", "-2s"], ["band deep c", "26s", "-9s"]] },
  aboutStory: { set: "d", shapes: [["dia rose", "21s", "-3s"], ["sq soft b", "18s", "-6s"], ["bowl c", "25s", "-1s"]] },
  aboutPhilosophy: { set: "c", shapes: [["tri rose", "20s", "-3s"], ["dia b", "17s", "-6s"], ["band soft c", "25s", "-1s"]] },
  aboutFounder: { set: "d", shapes: [["dia rose", "22s", "-5s"], ["sq deep b", "19s", "-2s"], ["bowl soft c", "24s", "-8s"]] },
  aboutApproach: { set: "a", shapes: [["sq soft", "20s", "-2s"], ["band rose b", "23s", "-7s"], ["dia deep c", "16s", "-4s"]] },
  aboutGallery: { set: "b", shapes: [["tri soft", "21s", "-6s"], ["dia rose b", "18s", "-1s"], ["band c", "27s", "-5s"]] },
  aboutTeam: { set: "c", shapes: [["dia soft", "19s", "-3s"], ["sq rose b", "22s", "-8s"], ["tri deep c", "17s", "-2s"]] },
  technology: { set: "c", shapes: [["dia soft", "19s", "-4s"], ["sq rose b", "23s", "-7s"], ["band c", "25s", "-1s"]] },
} satisfies Record<string, Section>;

export function Shapes({ name }: { name: keyof typeof sections }) {
  const { set, shapes } = sections[name];
  return (
    <div className="shp" data-set={set} aria-hidden="true">
      {shapes.map(([classes, duration, delay], i) => (
        <span
          key={i}
          className={`sh s${i + 1} ${classes}`}
          style={{ "--t": duration, "--dl": delay } as CSSProperties}
        >
          <i />
        </span>
      ))}
    </div>
  );
}
