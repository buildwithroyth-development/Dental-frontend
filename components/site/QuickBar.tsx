import Link from "next/link";
import { clinics, type Clinic } from "@/lib/site";

const line = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as const;

/* each action asks which of the two clinics is meant */
const actions: { id: string; label: string; title: string; icon: string; href: (c: Clinic) => string; detail: (c: Clinic) => string; external: boolean }[] = [
  { id: "call", label: "Call", title: "Call a clinic", icon: "M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2", href: (c) => c.phoneHref, detail: (c) => c.phone, external: false },
  { id: "chat", label: "WhatsApp", title: "Message a clinic on WhatsApp", icon: "M4 20l1.300-4A8 8 0 1 1 8 18.700L4 20zM9 9.500c0 3 2.500 5.500 5.500 5.500", href: (c) => c.whatsapp, detail: (c) => c.phone, external: true },
  { id: "map", label: "Directions", title: "Directions to a clinic", icon: "M12 21s-7-6.200-7-11.500a7 7 0 0 1 14 0C19 14.800 12 21 12 21zM12 7a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5z", href: (c) => c.map, detail: (c) => c.areas.slice(0, 2).join(", "), external: true },
];

/** The phone and tablet bar along the foot of the screen. */
export function QuickBar({ show }: { show: boolean }) {
  return (
    <>
      <div className={show ? "float-cta show" : "float-cta"}>
        <Link className="qb qb-book" href="/contact">
          <svg {...line}><path d="M4 6h16v14H4zM4 10h16M8 3v5M16 3v5" /></svg>Book
        </Link>
        {actions.map((a) => (
          <button className="qb" type="button" popoverTarget={`qb-${a.id}`} key={a.id}>
            <svg {...line}><path d={a.icon} /></svg>{a.label}
          </button>
        ))}
      </div>
      {actions.map((a) => (
        <div className="qb-sheet" id={`qb-${a.id}`} popover="auto" key={a.id}>
          <p>{a.title}</p>
          {clinics.map((c) => (
            <a href={a.href(c)} key={c.id} onClick={(e) => e.currentTarget.parentElement!.hidePopover()} {...(a.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
              <b>{c.name}</b><small>{a.detail(c)}</small>
            </a>
          ))}
        </div>
      ))}
    </>
  );
}
