import { premiumTooth } from "@/lib/premium-art";

/* Behind a section: light (cinema.css) and, in a few of them, the cut tooth. The set letter picks the side (fx.css). */
const sections = {
  hero: "c",
  about: "a",
  wedding: "b",
  treatments: "c",
  doctors: "d",
  why: "a",
  safety: "b",
  gallery: "c",
  reviews: "d",
  locations: "a",
  faq: "b",
  final: "d",
  aboutHero: "b",
  aboutStory: "d",
  aboutPhilosophy: "c",
  aboutFounder: "d",
  aboutApproach: "a",
  aboutGallery: "b",
  aboutTeam: "c",
  technology: "c",
} as const;

const toothed = new Set<string>(["hero", "treatments", "why", "reviews", "final", "aboutHero", "aboutPhilosophy", "aboutTeam"]);

export function Shapes({ name }: { name: keyof typeof sections }) {
  return (
    <div className="shp" data-name={name} data-set={sections[name]} aria-hidden="true">
      <b className="flare" />
      {toothed.has(name) && (
        <span className="sh s1 tooth">
          <i>
            <svg viewBox="0 0 100 100" dangerouslySetInnerHTML={{ __html: premiumTooth }} />
          </i>
        </span>
      )}
    </div>
  );
}
