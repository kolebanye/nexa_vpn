import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/all";
import { useRef } from "react";

import AnimatedTitle from "./AnimatedTitle";
import Button from "./Button";
import { images } from "../config/media";
import { servers, statusMeta } from "../data/servers";

gsap.registerPlugin(ScrollTrigger);

const Servers = () => {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      gsap.from(".server-row", {
        x: -30,
        opacity: 0,
        duration: 0.5,
        ease: "power2.out",
        stagger: 0.1,
        scrollTrigger: { trigger: ".server-list", start: "top 80%" },
      });
      gsap.from(".server-node", {
        scale: 0,
        opacity: 0,
        duration: 0.5,
        ease: "back.out(2)",
        stagger: 0.12,
        scrollTrigger: { trigger: ".server-map", start: "top 85%" },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="servers"
      ref={sectionRef}
      className="w-screen bg-surface-dark py-24 text-ink-light"
    >
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center text-center">
          <p className="font-general text-xs font-semibold uppercase tracking-[0.3em] text-primary-light">
            Инфраструктура
          </p>
          <AnimatedTitle
            title="сеть n<b>e</b>xa"
            containerClass="mt-4 !text-ink-light text-center"
          />
          <p className="mt-6 max-w-xl font-circular-web text-ink-light">
            Подключайтесь к оптимальному серверу или выбирайте локацию
            самостоятельно.
          </p>
        </div>

        <div className="mt-16 grid gap-10 lg:grid-cols-2">
          {/* Schematic map */}
          <div className="server-map relative aspect-[2/1] overflow-hidden rounded-3xl border border-white/10 bg-black/20">
            <img
              src={images.worldMap}
              alt="Схематичная карта серверов Nexa VPN"
              className="absolute inset-0 size-full object-contain opacity-70"
              loading="lazy"
            />
            {/* Animated connection lines */}
            <svg
              className="absolute inset-0 size-full"
              viewBox="0 0 100 50"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              {servers.slice(1).map((s) => (
                <line
                  key={s.id}
                  x1={servers[0].x}
                  y1={servers[0].y / 2}
                  x2={s.x}
                  y2={s.y / 2}
                  stroke="#9d8cff"
                  strokeWidth="0.2"
                  strokeDasharray="1 1"
                  opacity="0.5"
                >
                  <animate
                    attributeName="stroke-dashoffset"
                    from="0"
                    to="-4"
                    dur="1.2s"
                    repeatCount="indefinite"
                  />
                </line>
              ))}
            </svg>
            {/* Pulsing nodes */}
            {servers.map((s) => (
              <span
                key={s.id}
                className="server-node absolute -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${s.x}%`, top: `${s.y}%` }}
                title={`${s.country} — ${s.city}`}
              >
                <span
                  className="block size-2.5 rounded-full"
                  style={{ background: statusMeta[s.status].color }}
                />
                <span
                  className="absolute inset-0 animate-ping rounded-full"
                  style={{ background: statusMeta[s.status].color, opacity: 0.5 }}
                />
              </span>
            ))}
          </div>

          {/* Server list */}
          <div className="server-list flex flex-col gap-3">
            {servers.map((s) => (
              <div
                key={s.id}
                className="server-row flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.07] p-4 transition-colors hover:border-primary/40"
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl" aria-hidden="true">
                    {s.flag}
                  </span>
                  <div>
                    <p className="font-grotesk font-semibold">{s.country}</p>
                    <p className="text-xs font-medium text-ink-light">{s.city}</p>
                  </div>
                </div>

                <div className="flex items-center gap-5 text-right">
                  <div className="hidden sm:block">
                    <p className="text-xs font-medium text-ink-light">Ping</p>
                    <p className="font-general text-sm font-semibold">
                      {s.ping} ms
                    </p>
                  </div>
                  <div className="hidden w-20 sm:block">
                    <p className="text-xs font-medium text-ink-light">Нагрузка</p>
                    <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${s.load}%`,
                          background: statusMeta[s.status].color,
                        }}
                      />
                    </div>
                  </div>
                  <span
                    className="flex items-center gap-1.5 whitespace-nowrap text-xs font-semibold"
                    style={{ color: statusMeta[s.status].color }}
                  >
                    <span
                      className="size-1.5 rounded-full"
                      style={{ background: statusMeta[s.status].color }}
                    />
                    {statusMeta[s.status].label}
                  </span>
                </div>
              </div>
            ))}

            <Button
              to="/servers"
              title="Все серверы"
              containerClass="mt-3 w-fit bg-primary"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Servers;
