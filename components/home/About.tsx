import { Photo } from "@/components/shared/Photo";
import { SplitWords } from "@/components/shared/SplitWords";
import { Shapes } from "@/components/shared/Shapes";

const principles = [
  ["Patient-First Care", "We take time to understand your concerns and make your dental experience comfortable and reassuring."],
  ["Personalised Treatment Plans", "Every patient is different. We provide treatment recommendations based on individual dental conditions and expectations."],
  ["Conservative Dentistry", "We focus on preserving healthy natural teeth whenever possible and recommend treatment based on clinical assessment."],
];

/* The story and its two photographs side by side, then the three principles on one solid band. */
export function About() {
  return (
    <section className="section ab3" id="about" aria-labelledby="about-h">
      <Shapes name="about" />
      <div className="wrap">
        <div className="ab3-top">
          <div className="ab3-text">
            <span className="eyebrow" data-reveal="">A LITTLE ABOUT US</span>
            <h2 id="about-h" className="split h2" data-reveal=""><SplitWords>Good Dentistry. <span className="em">A Better Feeling.</span></SplitWords></h2>
            <p className="ab3-welcome" data-reveal="">Welcome to Dr. Bobby Thomas Dental &amp; Implant Centre, where we believe that great dental care begins with listening, understanding and providing the right guidance.</p>
            <p data-reveal="">With a focus on comprehensive dental care, we help patients maintain healthy teeth, address dental concerns and achieve smiles they feel confident about.</p>
            <p data-reveal="">Our approach is centred on understanding your complete oral health, including your teeth, gums, bone structure, bite and jaw joints, before recommending a treatment plan.</p>
            <p data-reveal="">We believe in preserving natural teeth wherever clinically appropriate, explaining every available option and ensuring that patients feel comfortable and informed throughout their dental journey.</p>
          </div>
          <div className="ab3-photos">
            <Photo name="about-1" alt="Treatment room at Dr. Bobby Thomas Dental Clinic" sizes="(max-width: 959px) 50vw, 290px" uncover />
            <Photo name="about-2" alt="A dentist treating a patient at the clinic" sizes="(max-width: 959px) 50vw, 290px" uncover delay="180ms" />
          </div>
        </div>
        <ol className="ab3-band" data-reveal="">
          {principles.map(([title, text], i) => (
            <li key={title}>
              <span className="n" aria-hidden="true">0{i + 1}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
