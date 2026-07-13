import { useState } from "react";

export default function FAQItem({
  item
}) {
  const [open, setOpen] =
    useState(false);

  return (
    <div className="faq-item">

      <button
        className="faq-question"
        onClick={() =>
          setOpen(!open)
        }
      >
        {item.question}
      </button>

      {open && (
        <div className="faq-answer">
          {item.answer}
        </div>
      )}

    </div>
  );
}