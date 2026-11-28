import Link from "next/link";
import { Photo } from "@/components/shared/Photo";
import { SplitWords } from "@/components/shared/SplitWords";
import { Shapes } from "@/components/shared/Shapes";

export function Gallery() {
  return (
    <section className="section" id="gallery" style={{ paddingTop: "0" }} aria-labelledby="gal-h">
      <Shapes name="gallery" />
      <div className="wrap">
        <div className="section-head split">
          <div>
            <span className="eyebrow" data-reveal="">REAL SMILES, REAL STORIES</span>
            <h2 id="gal-h" className="split h2" data-reveal=""><SplitWords>A Closer Look at <span className="em">Smile Transformations.</span></SplitWords></h2>
          </div>
          <div>
            <p className="lead" data-reveal="">Every smile is unique, and every dental treatment journey is different. Explore selected dental cases and smile transformations from our clinic.</p>
            <p className="lead" data-reveal="">From smile enhancement and teeth alignment to dental implants and full-mouth rehabilitation, discover examples of dental care focused on improving oral health and smile appearance.</p>
          </div>
        </div>
        <div className="results">
          <figure className="result" data-reveal="left"><Photo name="gallery/cosmetic-01" alt="Before and after veneer smile makeover, close-up of teeth" /></figure>
          <figure className="result" data-reveal="left"><Photo name="gallery/ortho-08" alt="Before and after orthodontic treatment, patient portrait" /></figure>
          <figure className="result" data-reveal="left"><Photo name="gallery/ortho-02" alt="Before and after orthodontic treatment, front view of teeth" /></figure>
        </div>
        <p className="more-link" data-reveal=""><Link className="link" href="/gallery">View the smile gallery →</Link></p>
      </div>
    </section>
  );
}
