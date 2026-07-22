import { TiLocationArrow } from "react-icons/ti";

import { BentoTilt, BentoCard } from "./BentoCard";
import { features } from "../data/features";

// Look up a feature by id so the layout stays hand-tuned while the copy lives
// in the data file.
const byId = Object.fromEntries(features.map((f) => [f.id, f]));

const Features = () => (
  <section id="features" className="bg-surface-dark pb-52">
    <div className="container mx-auto px-3 md:px-10">
      <div className="px-5 py-32">
        <p className="font-general text-xs font-semibold uppercase tracking-[0.3em] text-primary-light">
          Возможности Nexa VPN
        </p>
        <p className="mt-4 max-w-md font-circular-web text-lg text-ink-light">
          Защищённое подключение, высокая скорость и полный контроль над
          устройствами — всё в одном сервисе на базе AmneziaWG.
        </p>
      </div>

      {/* Hero card — AmneziaWG */}
      <BentoTilt className="border-hsla relative mb-7 h-96 w-full overflow-hidden rounded-2xl md:h-[65vh]">
        <BentoCard
          src={byId.protocol.video}
          titleParts={byId.protocol.titleParts}
          description={byId.protocol.description}
          tag="Протокол"
        />
      </BentoTilt>

      <div className="grid h-[135vh] w-full grid-cols-2 grid-rows-3 gap-7">
        {/* Servers — tall */}
        <BentoTilt className="bento-tilt_1 row-span-1 md:col-span-1 md:row-span-2">
          <BentoCard
            src={byId.servers.video}
            titleParts={byId.servers.titleParts}
            description={byId.servers.description}
            tag="Сеть"
          />
        </BentoTilt>

        {/* Devices — wide */}
        <BentoTilt className="bento-tilt_1 row-span-1 ms-32 md:col-span-1 md:ms-0">
          <BentoCard
            src={byId.devices.video}
            titleParts={byId.devices.titleParts}
            description={byId.devices.description}
            tag="Платформы"
          />
        </BentoTilt>

        {/* Speed — wide */}
        <BentoTilt className="bento-tilt_1 me-14 md:col-span-1 md:me-0">
          <BentoCard
            src={byId.speed.video}
            titleParts={byId.speed.titleParts}
            description={byId.speed.description}
            tag="Скорость"
          />
        </BentoTilt>

        {/* Control — small */}
        <BentoTilt className="bento-tilt_2">
          <BentoCard
            src={byId.control.video}
            titleParts={byId.control.titleParts}
            description={byId.control.description}
          />
        </BentoTilt>

        {/* Support — small (accent tile) */}
        <BentoTilt className="bento-tilt_2">
          <div className="flex size-full flex-col justify-between bg-gradient-to-br from-primary to-primary-dark p-5 text-ink-light">
            <h1 className="bento-title special-font max-w-64">
              24/7 SUPP<b>O</b>RT
            </h1>
            <p className="max-w-56 text-xs text-ink-light md:text-base">
              {byId.support.description}
            </p>
            <TiLocationArrow className="m-2 scale-[4] self-end opacity-80" />
          </div>
        </BentoTilt>
      </div>
    </div>
  </section>
);

export default Features;
