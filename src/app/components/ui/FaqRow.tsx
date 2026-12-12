"use client";

import { useId, useState } from "react";
import { Plus } from "lucide-react";

// CSS transitions instead of framer-motion, so the FAQ does not pull an
// animation library into the initial bundle. The answer stays in the DOM
// (good for SEO / LLMO) and is collapsed with grid-template-rows.
export default function FaqRow({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);
  const id = useId();

  return (
    <div className="refresh-faq">
      <h3>
        <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
          {question}
          <span className="refresh-faq__icon" aria-hidden="true" data-open={open}>
            <Plus size={19} />
          </span>
        </button>
      </h3>
      <div id={id} className="refresh-faq__panel" data-open={open} aria-hidden={!open}>
        <div className="refresh-faq__answer">
          <p>{answer}</p>
        </div>
      </div>
    </div>
  );
}
