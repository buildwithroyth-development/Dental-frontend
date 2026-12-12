import Link from "next/link";
import { clinics } from "@/lib/site";
import { FabAutoHide } from "./FabAutoHide";

const icon = { viewBox: "0 0 24 24", "aria-hidden": true } as const;

const callPath = "M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11 11 0 0 0 3.5.56 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.2.2 2.4.56 3.5a1 1 0 0 1-.25 1z";
const waPath = "M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.2 13.9c-.2.6-1.3 1.2-1.8 1.2-.5.1-1.1.1-1.8-.1-.4-.1-1-.3-1.7-.6-3-1.3-4.9-4.3-5-4.5-.1-.2-1.2-1.6-1.2-3s.8-2.1 1-2.4c.3-.3.6-.3.8-.3h.6c.2 0 .4 0 .6.5l.8 2c.1.2.1.3 0 .5l-.3.5-.4.4c-.1.2-.3.3-.1.6.2.3.7 1.2 1.5 1.9 1 .9 1.9 1.2 2.2 1.3.3.1.5.1.6-.1l.9-1.1c.2-.2.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.8-.1 1.4z";

/** Contact buttons down the right edge of every page; Call and WhatsApp ask which clinic. */
export function FloatingContact() {
  return (
    <>
      <FabAutoHide />
      <div className="fab" role="group" aria-label="Contact us">
        <button type="button" className="fab-call" popoverTarget="fab-call" aria-label="Call a clinic">
          <svg {...icon}><path fill="currentColor" d={callPath} /></svg>
          <span>Call Now</span>
        </button>
        <Link className="fab-book" href="/contact">
          <svg {...icon}><path fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" d="M4 6h16v14H4zM4 10h16M8 3v4M16 3v4" /></svg>
          <span>Book My Appointment</span>
        </Link>
        <button type="button" className="fab-wa" popoverTarget="fab-wa" aria-label="Chat with a clinic on WhatsApp">
          <svg {...icon}><path fill="currentColor" d={waPath} /></svg>
          <span>Chat on WhatsApp</span>
        </button>
      </div>
      {([["fab-call", "Call a clinic", "phoneHref"], ["fab-wa", "Chat on WhatsApp", "whatsapp"]] as const).map(([id, title, key]) => (
        <div className="fab-sheet" id={id} popover="auto" key={id}>
          <p>{title}</p>
          {clinics.map((c) => (
            <a href={c[key]} key={c.id} {...(key === "whatsapp" ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
              <b>{c.name}</b><small>{c.phone}</small>
            </a>
          ))}
        </div>
      ))}
    </>
  );
}
