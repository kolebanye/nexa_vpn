import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/all";

import AnimatedTitle from "./AnimatedTitle";
import FallbackImage from "./FallbackImage";
import { images } from "../config/media";

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  useGSAP(() => {
    const clipAnimation = gsap.timeline({
      scrollTrigger: {
        trigger: "#clip",
        start: "center center",
        end: "+=800 center",
        scrub: 0.5,
        pin: true,
        pinSpacing: true,
      },
    });

    clipAnimation.to(".mask-clip-path", {
      width: "100vw",
      height: "100vh",
      borderRadius: 0,
    });
  });

  return (
    <div id="about" className="min-h-screen w-screen">
      <div className="relative mb-8 mt-36 flex flex-col items-center gap-5">
        <p className="font-general text-sm font-semibold uppercase tracking-[0.3em] text-primary md:text-xs">
          О Nexa VPN
        </p>

        <AnimatedTitle
          title="одно подключ<b>е</b>ние. <br /> полная своб<b>о</b>да."
          containerClass="mt-5 !text-ink text-center"
        />

        <div className="about-subtext">
          <p className="text-ink">
            Nexa VPN создаёт защищённый туннель между вашим устройством и
            интернетом.
          </p>
          <p className="text-ink-soft">
            Вы выбираете сервер, подключаетесь одним нажатием и получаете
            стабильное соединение без сложных настроек. Подходит для телефона,
            компьютера, планшета и других устройств.
          </p>
        </div>
      </div>

      <div className="h-dvh w-screen" id="clip">
        <div className="mask-clip-path about-image">
          <FallbackImage
            src={images.about}
            alt="Защищённый туннель Nexa VPN между устройством и интернетом"
            variant="media"
            lazy={false}
          />
        </div>
      </div>
    </div>
  );
};

export default About;
