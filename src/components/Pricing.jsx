import { FaCheck } from "react-icons/fa";
import { useEffect, useRef } from "react";

import AnimatedTitle from "./AnimatedTitle";
import Button from "./Button";
import { plans } from "../data/plans";

const Pricing = () => {
  const gridRef = useRef(null);

  // Reveal the cards on scroll via IntersectionObserver + CSS. This is immune
  // to GSAP/ScrollTrigger position shifts caused by the pinned About section,
  // and — because the hidden state is only applied once JS runs — the cards
  // stay visible if anything ever fails.
  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;
    el.classList.add("reveal-ready");
    if (typeof IntersectionObserver === "undefined") {
      el.classList.add("in-view");
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          el.classList.add("in-view");
          io.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section id="pricing" className="w-screen bg-background py-24">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center text-center">
          <p className="font-general text-xs font-semibold uppercase tracking-[0.3em] text-primary">
            Тарифы
          </p>
          <AnimatedTitle
            title="выберите св<b>о</b>й тариф"
            containerClass="mt-4 !text-ink text-center"
          />
          <p className="mt-6 max-w-xl font-circular-web text-ink-soft">
            Один аккаунт. Несколько устройств. Подключение за несколько минут.
          </p>
        </div>

        <div
          ref={gridRef}
          className="pricing-grid mx-auto mt-16 grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-3"
        >
          {plans.map((plan) => {
            const rows = [
              plan.period,
              plan.devices,
              plan.servers,
              plan.traffic,
              plan.support,
            ].filter(Boolean);

            const muted = plan.highlight ? "text-ink-light/70" : "text-ink-soft";

            return (
              <div
                key={plan.id}
                className={`plan-card group relative flex flex-col rounded-3xl border p-7 transition-all duration-300 hover:-translate-y-2 ${
                  plan.highlight
                    ? "border-primary bg-surface-dark text-ink-light shadow-glow md:-translate-y-2 md:scale-[1.03]"
                    : "border-primary/15 bg-surface text-ink hover:shadow-glow-sm"
                }`}
              >
                {plan.badge && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-gradient-to-r from-accent-pink to-primary px-4 py-1 text-[10px] font-bold uppercase tracking-wide text-ink-light shadow-glow-sm">
                    {plan.badge}
                  </span>
                )}

                <h3 className="font-grotesk text-2xl font-bold">{plan.name}</h3>

                {/* Price */}
                <div className="mt-5">
                  {plan.oldPrice && (
                    <span className={`text-sm line-through ${muted}`}>
                      {plan.oldPrice.toLocaleString("ru-RU")} ₽
                    </span>
                  )}
                  <div className="flex items-end gap-1">
                    <span className="font-grotesk text-4xl font-bold leading-none">
                      {plan.price.toLocaleString("ru-RU")} ₽
                    </span>
                    <span className={`pb-1 text-sm ${muted}`}>/ {plan.period}</span>
                  </div>
                  <p className={`mt-2 text-sm font-medium ${muted}`}>
                    {plan.oldPrice ? "≈ " : ""}
                    {plan.perMonth.toLocaleString("ru-RU")} ₽ / мес
                  </p>
                </div>

                <div
                  className={`my-6 h-px w-full ${
                    plan.highlight ? "bg-white/15" : "bg-primary/10"
                  }`}
                />

                <ul className="flex flex-1 flex-col gap-3">
                  {rows.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm">
                      <FaCheck
                        className={`mt-0.5 shrink-0 ${
                          plan.highlight ? "text-accent-pink" : "text-primary"
                        }`}
                      />
                      <span
                        className={
                          plan.highlight ? "text-ink-light" : "text-ink-soft"
                        }
                      >
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>

                <Button
                  to={plan.route}
                  title={plan.cta}
                  containerClass={`mt-7 w-full justify-center ${
                    plan.highlight
                      ? "bg-gradient-to-r from-accent-pink to-primary"
                      : "bg-primary"
                  }`}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
