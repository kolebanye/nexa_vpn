import { useState } from "react";
import { FaDownload, FaBookOpen } from "react-icons/fa";

import AnimatedTitle from "./AnimatedTitle";
import Button from "./Button";
import FallbackImage from "./FallbackImage";
import { platforms, platformLinks } from "../data/platforms";
import { images } from "../config/media";

const Installation = () => {
  const [active, setActive] = useState(platforms[0].id);
  const current = platforms.find((p) => p.id === active);
  const Icon = current.icon;

  return (
    <section id="installation" className="w-screen bg-background py-24">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center text-center">
          <p className="font-general text-xs font-semibold uppercase tracking-[0.3em] text-primary">
            Установка
          </p>
          <AnimatedTitle
            title="подключайтесь <br /> на любом устр<b>о</b>йстве"
            containerClass="mt-4 !text-ink text-center"
          />
        </div>

        {/* Tabs */}
        <div className="mt-12 flex flex-wrap justify-center gap-2">
          {platforms.map((p) => {
            const TabIcon = p.icon;
            return (
              <button
                key={p.id}
                onClick={() => setActive(p.id)}
                className={`flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all ${
                  active === p.id
                    ? "bg-primary text-ink-light shadow-glow-sm"
                    : "bg-surface text-ink-soft hover:bg-background-secondary"
                }`}
              >
                <TabIcon /> {p.label}
              </button>
            );
          })}
        </div>

        {/* Panel */}
        <div className="mt-10 grid items-center gap-10 rounded-3xl border border-primary/15 bg-surface p-6 md:grid-cols-2 md:p-10">
          <div className="relative aspect-video overflow-hidden rounded-2xl">
            <FallbackImage
              src={images.installation}
              alt={`Установка Nexa VPN на ${current.label}`}
              variant="media"
            />
            <div className="absolute left-4 top-4 flex size-12 items-center justify-center rounded-2xl bg-white/90 text-2xl text-primary shadow-glow-sm">
              <Icon />
            </div>
          </div>

          <div>
            <h3 className="font-grotesk text-2xl font-bold text-ink">
              {current.label}
            </h3>
            <ol className="mt-5 flex flex-col gap-4">
              {current.steps.map((step, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary/15 font-grotesk text-sm font-bold text-primary">
                    {i + 1}
                  </span>
                  <span className="pt-0.5 font-circular-web text-ink-soft">
                    {step}
                  </span>
                </li>
              ))}
            </ol>

            <div className="mt-8 flex flex-wrap gap-3">
              {/* TODO: platformLinks[current.id] is "#" until real links exist */}
              <Button
                href={platformLinks[current.id]}
                title="Скачать приложение"
                leftIcon={<FaDownload className="mr-1" />}
                containerClass="bg-primary"
              />
              <Button
                href="#faq"
                title="Открыть инструкцию"
                leftIcon={<FaBookOpen className="mr-1" />}
                containerClass="bg-background-secondary !text-ink"
              />
            </div>
            <p className="mt-4 text-xs font-medium text-ink-soft">
              Скоро — собственное приложение Nexa VPN для всех платформ.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Installation;
