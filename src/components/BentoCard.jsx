import { useState, useRef } from "react";
import { TiLocationArrow } from "react-icons/ti";

import MediaVideo from "./MediaVideo";

/**
 * 3D tilt wrapper — unchanged mechanics from the original project.
 */
export const BentoTilt = ({ children, className = "" }) => {
  const [transformStyle, setTransformStyle] = useState("");
  const itemRef = useRef(null);

  const handleMouseMove = (event) => {
    if (!itemRef.current) return;

    const { left, top, width, height } =
      itemRef.current.getBoundingClientRect();

    const relativeX = (event.clientX - left) / width;
    const relativeY = (event.clientY - top) / height;

    const tiltX = (relativeY - 0.5) * 5;
    const tiltY = (relativeX - 0.5) * -5;

    const newTransform = `perspective(700px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale3d(.95, .95, .95)`;
    setTransformStyle(newTransform);
  };

  const handleMouseLeave = () => setTransformStyle("");

  return (
    <div
      ref={itemRef}
      className={className}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transform: transformStyle }}
    >
      {children}
    </div>
  );
};

/**
 * Feature card with a looping (fallback-aware) video background and the
 * original radial-gradient cursor hover effect.
 */
export const BentoCard = ({ src, title, titleParts, description, tag }) => {
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });
  const [hoverOpacity, setHoverOpacity] = useState(0);
  const hoverButtonRef = useRef(null);

  const handleMouseMove = (event) => {
    if (!hoverButtonRef.current) return;
    const rect = hoverButtonRef.current.getBoundingClientRect();
    setCursorPosition({
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    });
  };

  // Render "PRE<b>ACCENT</b>POST" if titleParts provided, else plain title.
  const heading = titleParts ? (
    <>
      {titleParts[0]}
      <b>{titleParts[1]}</b>
      {titleParts[2]}
    </>
  ) : (
    title
  );

  return (
    <div className="relative size-full overflow-hidden">
      {/* Media sits in its own absolutely-positioned layer so it never pushes
          the text content out of the card. */}
      <div className="absolute inset-0">
        <MediaVideo src={src} />
      </div>
      <div className="relative z-10 flex size-full flex-col justify-between bg-gradient-to-b from-surface-dark/55 via-surface-dark/10 to-surface-dark/80 p-5 text-ink-light">
        <div>
          <h1 className="bento-title special-font">{heading}</h1>
          {description && (
            <p className="text-shadow-media mt-3 max-w-64 text-xs font-medium text-ink-light md:text-base">
              {description}
            </p>
          )}
        </div>

        {tag && (
          <div
            ref={hoverButtonRef}
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setHoverOpacity(1)}
            onMouseLeave={() => setHoverOpacity(0)}
            className="border-hsla relative flex w-fit cursor-pointer items-center gap-1 overflow-hidden rounded-full bg-black/55 px-5 py-2 text-xs font-semibold uppercase tracking-wide text-white"
          >
            <div
              className="pointer-events-none absolute -inset-px opacity-0 transition duration-300"
              style={{
                opacity: hoverOpacity,
                background: `radial-gradient(100px circle at ${cursorPosition.x}px ${cursorPosition.y}px, #9d8cff88, #00000026)`,
              }}
            />
            <TiLocationArrow className="relative z-20" />
            <p className="relative z-20">{tag}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default BentoCard;
