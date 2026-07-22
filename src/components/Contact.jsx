import AnimatedTitle from "./AnimatedTitle";
import Button from "./Button";
import FallbackImage from "./FallbackImage";
import { images } from "../config/media";

const ImageClipBox = ({ src, alt, clipClass }) => (
  <div className={clipClass}>
    <FallbackImage src={src} alt={alt} variant="media" />
  </div>
);

const Contact = () => {
  return (
    <div id="contact" className="my-20 min-h-96 w-screen px-10">
      <div className="relative rounded-2xl bg-surface-dark py-24 text-ink-light sm:overflow-hidden">
        {/* Ambient glow */}
        <div className="pointer-events-none absolute inset-0 opacity-60">
          <div className="media-fallback" aria-hidden="true" />
        </div>

        <div className="absolute -left-20 top-0 z-[1] hidden h-full w-72 overflow-hidden sm:block lg:left-20 lg:w-96">
          <ImageClipBox
            src={images.contactDevice1}
            alt="Смартфон с приложением Nexa VPN"
            clipClass="contact-clip-path-1 h-72"
          />
          <ImageClipBox
            src={images.contactDevice2}
            alt="Ноутбук с защищённым VPN-подключением"
            clipClass="contact-clip-path-2 lg:translate-y-40 translate-y-60 h-72"
          />
        </div>

        <div className="absolute -top-40 left-20 z-[1] w-60 sm:top-1/2 md:left-auto md:right-10 lg:top-20 lg:w-80">
          <ImageClipBox
            src={images.serverRoom}
            alt="Серверная инфраструктура"
            clipClass="absolute h-80 md:scale-125"
          />
          <ImageClipBox
            src={images.vpnLaptop}
            alt="Абстрактный фиолетовый VPN-туннель"
            clipClass="sword-man-clip-path h-80 md:scale-125"
          />
        </div>

        <div className="relative z-10 flex flex-col items-center text-center">
          <p className="text-shadow-soft mb-10 font-general text-[10px] font-semibold uppercase tracking-[0.3em] text-primary-light">
            Готовы подключиться?
          </p>

          <AnimatedTitle
            title="получите <br /> свободный интернет <br /> уже сег<b>о</b>дня"
            containerClass="text-shadow-media special-font w-full !text-5xl !font-bold !leading-[.9] !text-ink-light md:!text-[6.2rem]"
          />

          <p className="text-shadow-media mt-8 max-w-md font-circular-web text-ink-light">
            Создайте аккаунт, выберите тариф и подключите первое устройство за
            несколько минут.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <Button
              to="/register"
              title="Создать аккаунт"
              containerClass="bg-primary cursor-pointer"
            />
            <Button
              href="#faq"
              title="Написать в поддержку"
              containerClass="bg-white/15 border border-white/25 !text-ink-light cursor-pointer"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
