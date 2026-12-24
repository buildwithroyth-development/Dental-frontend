import Link from "next/link";
import { SplitWords } from "@/components/shared/SplitWords";
import { site } from "@/lib/site";

const paths = {
  scan: <><path d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2" /><path d="M7 12h10" /></>,
  shield: <><path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z" /><path d="m9 12 2 2 4-4" /></>,
  calm: <><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" /></>,
  access: <><circle cx="12" cy="5" r="1.6" /><path d="M6 9h12M12 9v5l-3 6M12 14l3 6" /></>,
  screen: <><rect x="3" y="4" width="18" height="12" rx="2" /><path d="M8 20h8M12 16v4" /></>,
  pin: <><path d="M12 21s-6-5.6-6-10.5a6 6 0 0 1 12 0C18 15.400 12 21 12 21z" /><circle cx="12" cy="10.500" r="2" /></>,
  award: <><circle cx="12" cy="9" r="5" /><path d="m9 13.500-1.500 7L12 18l4.500 2.500-1.500-7" /></>,
  plane: <><path d="M21 15.500v-2L13.500 9V4.200a1.500 1.500 0 0 0-3 0V9L3 13.500v2l7.500-2.200v4.400l-2 1.500V21l3.500-1 3.500 1v-1.800l-2-1.500v-4.400z" /></>,
};

const reasons: [title: string, text: string, icon: keyof typeof paths][] = [
  ["Advanced digital diagnostics", "CBCT 3D scans, OPG, AI-assisted X-rays and a 3D oral scanner, all in the clinic. You get a precise diagnosis without separate trips to a scan centre.", "scan"],
  ["Strict sterilisation", "Every instrument is sterilised in a Class B autoclave, and we follow internationally recommended infection-control protocols at both clinics.", "shield"],
  ["A calm, welcoming space", "Clean, comfortable clinics designed to help you relax, with appointments planned to keep your waiting time short.", "calm"],
  ["Easy access", "Parking and wheelchair access are available, so getting to your appointment is simple for everyone.", "access"],
  ["Patient education room", "A dedicated room where we walk you through your scans, X-rays and treatment options, so you understand everything before you decide.", "screen"],
  ["Two central locations, convenient hours", "EGL, Domlur and Magrath Road, near MG Road. Both are open Monday to Saturday, 10:00 AM to 7:30 PM.", "pin"],
  ["30+ years of experience", "Led by Dr. Bobby Thomas (BDS, FICOI), with a team of specialists in orthodontics, root canals, gums, implants and TMJ.", "award"],
  ["Care for visitors to Bengaluru", "Patients travelling from abroad can plan their treatment in advance by email.", "plane"],
];

export function WhyBobby() {
  return (
    <section className="section alt" id="why" aria-labelledby="why-h">
      <div className="wrap why-grid">
        <div className="why-head">
          <span className="eyebrow" data-reveal="">WHY DR. BOBBY THOMAS</span>
          <h2 id="why-h" className="split h2" data-reveal=""><SplitWords>Small details that make <span className="em">every visit easier.</span></SplitWords></h2>
          <p className="why-note" data-reveal="">Two central clinics, 30+ years of experience and a team of specialists, planned around your time.</p>
          <div className="actions" data-reveal="">
            <Link className="btn" href="/contact">Book a consultation <span className="arrow" aria-hidden="true">→</span></Link>
            <a className="btn btn-ghost" href={site.phoneHref}>Call {site.phone}</a>
          </div>
        </div>
        <ol className="why8">
          {reasons.map(([title, text, icon]) => (
            <li data-reveal="" key={title}>
              <svg className="why-ic" viewBox="0 0 24 24" width="26" height="26" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">{paths[icon]}</svg>
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
