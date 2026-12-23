import { SplitWords } from "@/components/shared/SplitWords";

const reasons: [title: string, text: string][] = [
  ["Advanced digital diagnostics", "CBCT 3D scans, OPG, AI-assisted X-rays and a 3D oral scanner, all in the clinic. You get a precise diagnosis without separate trips to a scan centre."],
  ["Strict sterilisation", "Every instrument is sterilised in a Class B autoclave, and we follow internationally recommended infection-control protocols at both clinics."],
  ["A calm, welcoming space", "Clean, comfortable clinics designed to help you relax, with appointments planned to keep your waiting time short."],
  ["Easy access", "Parking and wheelchair access are available, so getting to your appointment is simple for everyone."],
  ["Patient education room", "A dedicated room where we walk you through your scans, X-rays and treatment options, so you understand everything before you decide."],
  ["Two central locations, convenient hours", "EGL, Domlur and Magrath Road, near MG Road. Both are open Monday to Saturday, 10:00 AM to 7:30 PM."],
  ["30+ years of experience", "Led by Dr. Bobby Thomas (BDS, FICOI), with a team of specialists in orthodontics, root canals, gums, implants and TMJ."],
  ["Care for visitors to Bengaluru", "Patients travelling from abroad can plan their treatment in advance by email."],
];

export function WhyBobby() {
  return (
    <section className="section alt" id="why" aria-labelledby="why-h">
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow" data-reveal="">WHY DR. BOBBY THOMAS</span>
          <h2 id="why-h" className="split h2" data-reveal=""><SplitWords>Small details that make <span className="em">every visit easier.</span></SplitWords></h2>
        </div>
        <ol className="why8">
          {reasons.map(([title, text]) => (
            <li data-reveal="" key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
