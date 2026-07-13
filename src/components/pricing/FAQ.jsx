import faqData from "../../data/faqData";
import FAQItem from "./FAQItem";

export default function FAQ() {
  return (
    <section className="section">

      <div className="container">

        <div className="section-heading">

          <span>FAQ</span>

          <h2>
            Frequently Asked
            Questions
          </h2>

        </div>

        <div className="faq-wrapper">

          {faqData.map(
            (item, index) => (
              <FAQItem
                key={index}
                item={item}
              />
            )
          )}

        </div>

      </div>

    </section>
  );
}