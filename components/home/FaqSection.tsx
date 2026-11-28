import { SplitWords } from "@/components/shared/SplitWords";
import { Faq } from "@/components/shared/Faq";
import { faqs } from "@/lib/site";
import { Shapes } from "@/components/shared/Shapes";

export function FaqSection() {
  return (
    <section className="section" id="faq" style={{ paddingTop: "0" }} aria-labelledby="faq-h">
      <Shapes name="faq" />
      <div className="wrap faq-wrap">
        <div className="sticky">
          <span className="eyebrow" data-reveal="">GOOD TO KNOW</span>
          <h2 id="faq-h" className="split h2" data-reveal=""><SplitWords>Frequently Asked Questions.</SplitWords></h2>
        </div>
        <Faq items={faqs} />
      </div>
    </section>
  );
}
