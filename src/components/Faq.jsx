import { useState } from "react";
import { FiPlus } from "react-icons/fi";

import AnimatedTitle from "./AnimatedTitle";
import { faqItems } from "../data/faq";

const Faq = () => {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="w-screen bg-background-secondary py-24">
      <div className="container mx-auto max-w-3xl px-6">
        <div className="flex flex-col items-center text-center">
          <p className="font-general text-xs font-semibold uppercase tracking-[0.3em] text-primary">
            Поддержка
          </p>
          <AnimatedTitle
            title="частые воп<b>р</b>осы"
            containerClass="mt-4 !text-ink text-center"
          />
        </div>

        <div className="mt-12 flex flex-col gap-3">
          {faqItems.map((item, i) => {
            const isOpen = open === i;
            return (
              <div
                key={i}
                className="overflow-hidden rounded-2xl border border-primary/15 bg-surface"
              >
                <button
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 p-5 text-left"
                >
                  <span className="font-grotesk text-base font-semibold text-ink">
                    {item.q}
                  </span>
                  <FiPlus
                    className={`shrink-0 text-primary transition-transform duration-300 ${
                      isOpen ? "rotate-45" : ""
                    }`}
                    size={22}
                  />
                </button>
                <div className={`faq-answer ${isOpen ? "open" : ""}`}>
                  <div>
                    <p className="px-5 pb-5 font-circular-web text-sm text-ink-soft">
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Faq;
