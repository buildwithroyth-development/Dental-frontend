import { SplitWords } from "@/components/shared/SplitWords";
import { Shapes } from "@/components/shared/Shapes";

export function Reviews() {
  return (
    <section className="section" id="reviews" aria-labelledby="rev-h">
      <Shapes name="reviews" />
      <div className="wrap">
        <div className="rv-head">
          <div>
            <span className="eyebrow" data-reveal="">PATIENT EXPERIENCES</span>
            <h2 id="rev-h" className="split h2" data-reveal=""><SplitWords>Smiles That Speak for Themselves.</SplitWords></h2>
          </div>
          <p className="rv-src" data-reveal=""><span className="rv-g" aria-hidden="true">G</span> Reviews shared by patients on Google</p>
        </div>
        <div className="rv-list">
          <figure className="rv" data-reveal="">
            <span className="rv-stars" role="img" aria-label="5 out of 5 stars">★★★★★</span>
            <blockquote><p>I have had a very positive experience at Dr Bobby’s Dental Clinic and would highly recommend it to anyone looking for professional, patient and caring dental care. The clinic is spacious, clean and well-equipped, with all the necessary modern equipment. Dr Bobby takes the time to thoroughly analyse the situation before recommending any procedures.</p></blockquote>
            <figcaption><span className="rv-av" aria-hidden="true">JS</span><div><b>Jannavi Selvaraj</b></div></figcaption>
          </figure>
          <figure className="rv" data-reveal="">
            <span className="rv-stars" role="img" aria-label="5 out of 5 stars">★★★★★</span>
            <blockquote><p>I recently visited the clinic and was thoroughly impressed by the excellent ambience, which is modern, spotless, and incredibly welcoming. I was treated by Dr. Saadh for a root canal treatment, and the experience was outstanding. The treatment itself was seamless, highly precise, and entirely painless.</p></blockquote>
            <figcaption><span className="rv-av" aria-hidden="true">AP</span><div><b>Aishwarya Parthasarathy</b></div></figcaption>
          </figure>
          <figure className="rv" data-reveal="">
            <span className="rv-stars" role="img" aria-label="5 out of 5 stars">★★★★★</span>
            <blockquote><p>I have been visiting this dentist for the past few years, and my experience has always been excellent. I had a root canal treatment followed by a crown, and even after all these years, it is still in perfect condition with no issues at all.</p></blockquote>
            <figcaption><span className="rv-av" aria-hidden="true">MG</span><div><b>Maneesha Gangadharan</b></div></figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
