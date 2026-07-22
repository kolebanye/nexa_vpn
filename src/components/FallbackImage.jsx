import { useState } from "react";

/**
 * <img> that swaps to an animated gradient placeholder if the file is missing.
 * Always renders `alt` for accessibility. Use `variant="media"` for a vivid
 * purple network backdrop, or the default soft light placeholder.
 */
const FallbackImage = ({
  src,
  alt,
  className = "",
  imgClassName = "",
  variant = "light",
  lazy = true,
  width,
  height,
}) => {
  const [failed, setFailed] = useState(false);

  return (
    <div className={`relative size-full overflow-hidden ${className}`}>
      <div
        className={variant === "media" ? "media-fallback" : "img-fallback absolute inset-0"}
        aria-hidden="true"
      />
      {!failed && (
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading={lazy ? "lazy" : "eager"}
          decoding="async"
          onError={() => setFailed(true)}
          className={`relative size-full object-cover ${imgClassName}`}
        />
      )}
    </div>
  );
};

export default FallbackImage;
