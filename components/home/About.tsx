import { Photo } from "@/components/shared/Photo";
import { SplitWords } from "@/components/shared/SplitWords";
import { Shapes } from "@/components/shared/Shapes";

export function About() {
  return (
    <section className="section ab2" id="about" aria-labelledby="about-h">
      <Shapes name="about" />
      <div className="wrap">
        <div className="ab2-head">
          <div>
            <span className="eyebrow" data-reveal="">A LITTLE ABOUT US</span>
            <h2 id="about-h" className="split h2" data-reveal=""><SplitWords>Good Dentistry. <span className="em">A Better Feeling.</span></SplitWords></h2>
          </div>
          <p className="lead" data-reveal="">Welcome to Dr. Bobby Thomas Dental &amp; Implant Centre, where we believe that great dental care begins with listening, understanding and providing the right guidance.</p>
        </div>
        <div className="ab2-body">
          <div className="ab2-media lay" data-layers="" data-range="60">
            <div className="ly ly-a" data-depth="-0.1"><Photo name="about-1" alt="Treatment room at Dr. Bobby Thomas Dental Clinic" uncover /></div>
            <div className="ly ly-b" data-depth="0.45"><Photo name="about-2" alt="A dentist treating a patient at the clinic" uncover delay="200ms" /></div>
          </div>
          <div className="ab2-text">
            <p data-reveal="">With a focus on comprehensive dental care, we help patients maintain healthy teeth, address dental concerns and achieve smiles they feel confident about.</p>
            <p data-reveal="">Our approach is centred on understanding your complete oral health, including your teeth, gums, bone structure, bite and jaw joints, before recommending a treatment plan.</p>
            <p data-reveal="">We believe in preserving natural teeth wherever clinically appropriate, explaining every available option and ensuring that patients feel comfortable and informed throughout their dental journey.</p>
          </div>
        </div>
        <div className="keys ab2-keys">
            <div className="key" data-reveal=""><span className="key-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg></span><div><span className="num">01</span><h3>Patient-First Care</h3><p>We take time to understand your concerns and make your dental experience comfortable and reassuring.</p></div></div>
            <div className="key" data-reveal=""><span className="key-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="4" width="14" height="17" rx="2.5"/><path d="M9 4.5h6M9 11l2 2 4-4M9 17h6"/></svg></span><div><span className="num">02</span><h3>Personalised Treatment Plans</h3><p>Every patient is different. We provide treatment recommendations based on individual dental conditions and expectations.</p></div></div>
            <div className="key" data-reveal=""><span className="key-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M8 3.5c-2.4 0-4 1.8-4 4.4 0 2.4 1 3.8 1.4 6.6.5 3 1 6 2.6 6 1.5 0 1.3-5 3-5h2c1.7 0 1.5 5 3 5 1.6 0 2.1-3 2.6-6 .4-2.8 1.4-4.2 1.4-6.6 0-2.6-1.6-4.4-4-4.4-1.4 0-2.1.8-4 .8s-2.6-.8-4-.8z"/></svg></span><div><span className="num">03</span><h3>Conservative Dentistry</h3><p>We focus on preserving healthy natural teeth whenever possible and recommend treatment based on clinical assessment.</p></div></div></div>
      </div>
    </section>
  );
}
