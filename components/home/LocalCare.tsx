import Link from "next/link";
import { SplitWords } from "@/components/shared/SplitWords";

const A = ({ to, children }: { to: string; children: string }) => (
  <Link className="link" href={to}>{children}</Link>
);

/** What people search for, answered in plain words with links to the right pages. */
export function LocalCare() {
  return (
    <section className="section" id="near-you" aria-labelledby="near-h">
      <div className="wrap">
        <div className="section-head">
          <h2 id="near-h" className="split h2" data-reveal=""><SplitWords>Expert dental care in Domlur and near <span className="em">MG Road.</span></SplitWords></h2>
          <p className="lead" data-reveal="">
            For over 30 years, Dr. Bobby Thomas has helped Bengaluru smile with confidence. Visit us at{" "}
            <A to="/clinics/egl">EGL Embassy Golf Links, Domlur</A>, or on{" "}
            <A to="/clinics/magrath">Magrath Road, opposite Garuda Mall</A>, within easy reach of Indiranagar, Ashok Nagar and Richmond Road.
          </p>
        </div>
        <ul className="near">
          <li data-reveal="">
            <h3>Best orthodontists in Bengaluru</h3>
            <p>
              Straighten your smile your way, with <A to="/treatments/orthodontics">braces or clear aligners</A> planned around your face and bite by{" "}
              <A to="/doctors/pranav">Dr. Pranav Pradeep</A> and <A to="/doctors/amit-asudani">Dr. Amit Asudani</A>.
            </p>
          </li>
          <li data-reveal="">
            <h3>Best family dentist near you</h3>
            <p>
              From a child&apos;s <A to="/treatments/pediatric-dentistry">first visit</A> to <A to="/treatments/dental-implants">dental implants</A>,{" "}
              <A to="/treatments/gum-periodontal">gum care</A> and <A to="/treatments/cosmetic-dentistry">smile makeovers</A>, your whole family is looked
              after under one roof. <A to="/contact">Book a visit</A>.
            </p>
          </li>
          <li data-reveal="">
            <h3>Best root canal specialists</h3>
            <p>
              Relief from tooth pain, and a real chance to keep your natural tooth. Our <A to="/treatments/root-canal">root canal care</A> is led by{" "}
              <A to="/doctors/rajaram">Dr. Rajaram S</A>, endodontist, with <A to="/doctors/saad-ahmed">Dr. Saad Ahmed</A>.
            </p>
          </li>
        </ul>
      </div>
    </section>
  );
}
