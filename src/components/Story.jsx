import gsap from "gsap";
import { useRef } from "react";

import Button from "./Button";
import AnimatedTitle from "./AnimatedTitle";
import FallbackImage from "./FallbackImage";
import { images } from "../config/media";

const steps = [
  { n: "01", label: "Создайте аккаунт" },
  { n: "02", label: "Выберите и оплатите тариф" },
  { n: "03", label: "Получите конфигурацию и подключитесь" },
];

const Connect = () => {
  const frameRef = useRef(null);

  const handleMouseMove = (e) => {
    const { clientX, clientY } = e;
    const element = frameRef.current;
    if (!element) return;

    const rect = element.getBoundingClientRect();
    const xPos = clientX - rect.left;
    const yPos = clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((yPos - centerY) / centerY) * -10;
    const rotateY = ((xPos - centerX) / centerX) * 10;

    gsap.to(element, {
      duration: 0.3,
      rotateX,
      rotateY,
      transformPerspective: 500,
      ease: "power1.inOut",
    });
  };

  const handleMouseLeave = () => {
    const element = frameRef.current;
    if (element) {
      gsap.to(element, {
        duration: 0.3,
        rotateX: 0,
        rotateY: 0,
        ease: "power1.inOut",
      });
    }
  };

  return (
    <div id="connect" className="min-h-dvh w-screen bg-surface-dark text-ink-light">
      <div className="flex size-full flex-col items-center py-10 pb-24">
        <p className="font-general text-sm font-semibold uppercase tracking-[0.3em] text-primary-light md:text-xs">
          Подключение
        </p>

        <div className="relative size-full">
          <AnimatedTitle
            title="три шага <br /> до защищённого интерн<b>е</b>та"
            containerClass="mt-5 pointer-events-none relative z-10 !text-ink-light"
          />

          <div className="story-img-container">
            <div className="story-img-mask">
              <div className="story-img-content">
                <div
                  ref={frameRef}
                  onMouseMove={handleMouseMove}
                  onMouseLeave={handleMouseLeave}
                  onMouseUp={handleMouseLeave}
                  onMouseEnter={handleMouseLeave}
                  className="size-full"
                >
                  <FallbackImage
                    src={images.story}
                    alt="Приложение Nexa VPN на телефоне: QR-код конфигурации и статус «Защищено»"
                    variant="media"
                    imgClassName="object-contain"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="-mt-80 flex w-full justify-center md:-mt-64 md:me-44 md:justify-end">
          <div className="flex h-full w-fit flex-col items-center md:items-start">
            <ul className="mb-5 flex flex-col gap-3">
              {steps.map((s) => (
                <li key={s.n} className="flex items-center gap-3">
                  <span className="flex size-8 items-center justify-center rounded-full bg-primary/20 font-grotesk text-sm font-bold text-primary-light">
                    {s.n}
                  </span>
                  <span className="font-circular-web text-ink-light">
                    {s.label}
                  </span>
                </li>
              ))}
            </ul>

            <p className="max-w-sm text-center font-circular-web text-ink-light md:text-start">
              После оплаты конфигурация появится в личном кабинете. Скачайте
              приложение, импортируйте профиль и подключитесь к выбранному
              серверу.
            </p>

            <Button
              id="install-guide-btn"
              href="#installation"
              title="Инструкция по установке"
              containerClass="mt-5 bg-primary"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Connect;
