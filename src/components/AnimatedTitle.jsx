import { gsap } from "gsap";
import { useEffect, useRef } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import clsx from "clsx";

gsap.registerPlugin(ScrollTrigger);

const AnimatedTitle = ({ title, containerClass }) => {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const words = containerRef.current.querySelectorAll(".animated-word");

      // Drive the reveal with GSAP's native transform props (not a CSS
      // `transform` string) so every word reliably settles back to a flat,
      // upright position instead of getting stuck mid-skew.
      gsap.set(words, {
        opacity: 0,
        yPercent: 60,
        rotationX: -55,
        transformOrigin: "50% 100% -40px",
        transformPerspective: 800,
      });

      gsap.to(words, {
        opacity: 1,
        yPercent: 0,
        rotationX: 0,
        ease: "power3.out",
        duration: 0.9,
        stagger: 0.03,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 85%",
          once: true, // reveal once — never reverse back into a skewed state
        },
      });
    }, containerRef);

    return () => ctx.revert(); // Clean up on unmount
  }, []);

  return (
    <div ref={containerRef} className={clsx("animated-title", containerClass)}>
      {title.split("<br />").map((line, index) => (
        <div
          key={index}
          className="flex-center max-w-full flex-wrap gap-2 px-10 md:gap-3"
        >
          {line.split(" ").map((word, idx) => (
            <span
              key={idx}
              className="animated-word"
              dangerouslySetInnerHTML={{ __html: word }}
            />
          ))}
        </div>
      ))}
    </div>
  );
};

export default AnimatedTitle;
