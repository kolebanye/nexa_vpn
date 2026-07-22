import { useRef, useState } from "react";

/**
 * A looping background video with a graceful animated fallback.
 *
 * If the source file is missing (404) or fails to decode, the `<video>` stays
 * hidden and an animated CSS gradient (`.media-fallback`) shows instead — the
 * screen is never blank. This lets the project ship without bundling heavy
 * video assets while keeping every visual slot filled.
 */
const MediaVideo = ({
  src,
  poster,
  className = "",
  eager = false, // hero uses eager; secondary videos lazy-load metadata
  onReady,
}) => {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const ref = useRef(null);

  return (
    <div className={`relative size-full overflow-hidden ${className}`}>
      {/* Animated placeholder — always rendered underneath the video */}
      {(!loaded || failed) && <div className="media-fallback" aria-hidden="true" />}

      {!failed && (
        <video
          ref={ref}
          src={src}
          poster={poster}
          loop
          muted
          autoPlay
          playsInline
          preload={eager ? "auto" : "metadata"}
          className={`absolute left-0 top-0 size-full object-cover object-center transition-opacity duration-700 ${
            loaded ? "opacity-100" : "opacity-0"
          }`}
          onLoadedData={() => {
            setLoaded(true);
            onReady?.();
          }}
          onError={() => {
            setFailed(true);
            onReady?.();
          }}
        />
      )}
    </div>
  );
};

export default MediaVideo;
