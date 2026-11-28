import Image from "next/image";
import Link from "next/link";
import teeth from "@/public/images/teeth-3d.png";
import { SplitWords } from "@/components/shared/SplitWords";
import { Shapes } from "@/components/shared/Shapes";

export function FinalCta() {
  return (
    <section className="section final" id="final" aria-labelledby="final-h">
      <Shapes name="final" />
      <div className="wrap" data-layers="" data-range="140">
        <div className="smile-3d" data-depth="0.25" aria-hidden="true"><span className="bob"><Image src={teeth} alt="" sizes="270px" /></span></div>
        <span className="eyebrow" data-reveal="">YOUR NEXT STEP STARTS HERE</span>
        <h2 id="final-h" className="split h2" data-reveal=""><SplitWords>Let&apos;s Talk About <span className="em">Your Smile.</span></SplitWords></h2>
        <p className="lead" data-reveal="">Whether you need a routine dental check-up, have a damaged or missing tooth, experience gum or jaw discomfort, or want to enhance your smile, our dental team is here to help.</p>
        <p className="lead" data-reveal="">Take the first step towards better oral health with a personalised dental consultation at Dr. Bobby Thomas Dental &amp; Implant Centre, Bengaluru.</p>
        <div className="actions" data-reveal="">
          <Link className="btn" href="/contact">Book a consultation <span className="arrow" aria-hidden="true">→</span></Link>
          <a className="btn btn-ghost" href="https://wa.me/919036031742" target="_blank" rel="noopener">Message on WhatsApp</a>
        </div>
      </div>
    </section>
  );
}
