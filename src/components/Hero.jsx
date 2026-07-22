import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/all";
import { useEffect, useRef, useState } from "react";

import VideoPreview from "./VideoPreview";
import { heroVideos } from "../config/media";

gsap.registerPlugin(ScrollTrigger);

const totalVideos = heroVideos.length;
const getVideoSrc = (index) => heroVideos[(index - 1) % totalVideos];

const Hero = () => {
  const [currentIndex, setCurrentIndex] = useState(1);
  const [hasClicked, setHasClicked] = useState(false);

  const [loading, setLoading] = useState(true);
  const [loadedVideos, setLoadedVideos] = useState(0);

  const nextVdRef = useRef(null);

  // Count both successful loads AND errors so a missing file never hangs
  // the loader (the animated CSS fallback shows instead).
  const handleVideoReady = () => setLoadedVideos((prev) => prev + 1);

  useEffect(() => {
    if (loadedVideos >= totalVideos - 1) {
      setLoading(false);
    }
  }, [loadedVideos]);

  // Safety net: never keep the loader up longer than 2.5s regardless of media.
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 2500);
    return () => clearTimeout(t);
  }, []);

  const handleMiniVdClick = () => {
    setHasClicked(true);
    setCurrentIndex((prevIndex) => (prevIndex % totalVideos) + 1);
  };

  useGSAP(
    () => {
      if (hasClicked) {
        gsap.set("#next-video", { visibility: "visible" });
        gsap.to("#next-video", {
          transformOrigin: "center center",
          scale: 1,
          width: "100%",
          height: "100%",
          duration: 1,
          ease: "power1.inOut",
          onStart: () => nextVdRef.current?.play?.(),
        });
        gsap.from("#current-video", {
          transformOrigin: "center center",
          scale: 0,
          duration: 1.5,
          ease: "power1.inOut",
        });
      }
    },
    { dependencies: [currentIndex], revertOnUpdate: true }
  );

  useGSAP(() => {
    gsap.set("#video-frame", {
      clipPath: "polygon(14% 0, 72% 0, 88% 90%, 0 95%)",
      borderRadius: "0% 0% 40% 10%",
    });
    gsap.from("#video-frame", {
      clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
      borderRadius: "0% 0% 0% 0%",
      ease: "power1.inOut",
      scrollTrigger: {
        trigger: "#video-frame",
        start: "center center",
        end: "bottom center",
        scrub: true,
      },
    });
  });

  return (
    <div className="relative h-dvh w-screen overflow-x-hidden">
      {loading && (
        <div className="flex-center absolute z-[100] h-dvh w-screen overflow-hidden bg-background">
          <div className="three-body">
            <div className="three-body__dot"></div>
            <div className="three-body__dot"></div>
            <div className="three-body__dot"></div>
          </div>
        </div>
      )}

      <div
        id="video-frame"
        className="relative z-10 h-dvh w-screen overflow-hidden rounded-lg bg-surface-dark"
      >
        {/* Base animated backdrop — always visible behind the videos */}
        <div className="media-fallback" aria-hidden="true" />

        <div>
          {/* Hover-preview mini video that swaps the hero clip on click */}
          <div className="mask-clip-path absolute-center absolute z-50 size-64 cursor-pointer overflow-hidden rounded-lg">
            <VideoPreview>
              <div
                onClick={handleMiniVdClick}
                className="origin-center scale-50 opacity-0 transition-all duration-500 ease-in hover:scale-100 hover:opacity-100"
              >
                <div className="media-fallback" aria-hidden="true" />
                <video
                  src={getVideoSrc((currentIndex % totalVideos) + 1)}
                  loop
                  muted
                  playsInline
                  id="current-video"
                  className="relative size-64 origin-center scale-150 object-cover object-center"
                  onLoadedData={handleVideoReady}
                  onError={handleVideoReady}
                />
              </div>
            </VideoPreview>
          </div>

          <div
            id="next-video"
            className="absolute-center invisible absolute z-20 size-64 overflow-hidden rounded-lg"
          >
            <div className="media-fallback" aria-hidden="true" />
            <video
              ref={nextVdRef}
              src={getVideoSrc(currentIndex)}
              loop
              muted
              playsInline
              className="relative size-full object-cover object-center"
              onLoadedData={handleVideoReady}
              onError={handleVideoReady}
            />
          </div>

          <video
            src={getVideoSrc(currentIndex === totalVideos - 1 ? 1 : currentIndex)}
            autoPlay
            loop
            muted
            playsInline
            className="absolute left-0 top-0 size-full object-cover object-center"
            onLoadedData={handleVideoReady}
            onError={handleVideoReady}
          />
        </div>

        {/* Brand watermark */}
        <h1 className="special-font hero-heading absolute bottom-5 right-5 z-40 text-ink-light">
          V<b>P</b>N
        </h1>

        <div className="absolute left-0 top-0 z-40 flex size-full flex-col justify-center">
          <div className="px-5 sm:px-10">
            <h1 className="hero-reveal special-font hero-heading text-ink-light">
              NE<b>X</b>A
            </h1>

            <p className="hero-reveal text-shadow-media mb-7 mt-4 max-w-md font-robert-regular text-base font-medium text-ink-light sm:text-lg">
              Высокая скорость, защищённое соединение и доступ к нужным сервисам
              на всех ваших устройствах.
            </p>

            <p className="hero-reveal text-shadow-soft font-general text-[11px] font-semibold uppercase tracking-[0.25em] text-ink-light">
              AmneziaWG · До 7 устройств · Серверы по всему миру
            </p>
          </div>
        </div>
      </div>

      {/* Layered watermark for depth (matches the original design) */}
      <h1 className="special-font hero-heading absolute bottom-5 right-5 text-surface-dark">
        V<b>P</b>N
      </h1>
    </div>
  );
};

export default Hero;
