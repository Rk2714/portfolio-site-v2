"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Plus } from "lucide-react";

export default function FaqRow({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const reduced = useReducedMotion();
  const transition = { duration: reduced ? 0 : 0.25, ease: "easeOut" as const };

  return (
    <div className="refresh-faq">
      <h3>
        <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
          {question}
          <motion.span aria-hidden="true" initial={false} animate={{ rotate: open ? 45 : 0 }} transition={transition}>
            <Plus size={19} />
          </motion.span>
        </button>
      </h3>
      <div id={id} aria-hidden={!open}>
        <AnimatePresence initial={false}>
          {open && (
            <motion.div className="refresh-faq__answer" initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} transition={transition}>
              <p>{answer}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
