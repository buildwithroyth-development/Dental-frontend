import { SplitWords } from "@/components/shared/SplitWords";
import { Faq } from "@/components/shared/Faq";
import { faqs, site } from "@/lib/site";
import { Shapes } from "@/components/shared/Shapes";

export function FaqSection() {
  return (
    <section className="section" id="faq" style={{ paddingTop: "0" }} aria-labelledby="faq-h">
      <Shapes name="faq" />
      <div className="wrap faq-wrap">
        <div className="sticky">
          <span className="eyebrow" data-reveal="">GOOD TO KNOW</span>
          <h2 id="faq-h" className="split h2" data-reveal=""><SplitWords>Frequently Asked Questions.</SplitWords></h2>
          <p className="faq-intro" data-reveal="">Quick answers about our clinics, treatments and how to book. Can&rsquo;t find yours? Ask us directly.</p>
          <div className="faq-ask" data-reveal="">
            <a className="btn btn-sm" href={site.phoneHref}>Call {site.phone}</a>
            <a className="btn btn-sm btn-ghost" href={site.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp us</a>
          </div>
        </div>
        <Faq items={faqs} />
      </div>
    </section>
  );
}
