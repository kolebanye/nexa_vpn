import { Link } from "react-router-dom";

/**
 * Nexa VPN logo — a secured-tunnel "N" mark with a purple accent, drawn
 * inline as SVG so it stays crisp at any size and needs no asset file.
 */
const Logo = ({ className = "", dark = false, withWordmark = true }) => (
  <Link
    to="/"
    className={`group flex items-center gap-2.5 ${className}`}
    aria-label="Nexa VPN — на главную"
  >
    <svg
      width="36"
      height="36"
      viewBox="0 0 40 40"
      fill="none"
      className="shrink-0 transition-transform duration-500 group-hover:rotate-[8deg]"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="logoGrad" x1="0" y1="0" x2="40" y2="40">
          <stop stopColor="#9d8cff" />
          <stop offset="0.55" stopColor="#6c4dff" />
          <stop offset="1" stopColor="#4e32d8" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="36" height="36" rx="11" fill="url(#logoGrad)" />
      <path
        d="M12 28 L12 12 L28 28 L28 12"
        stroke="#f8f6ff"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <circle cx="12" cy="12" r="2.4" fill="#db77ff" />
      <circle cx="28" cy="28" r="2.4" fill="#5a8cff" />
    </svg>
    {withWordmark && (
      <span className="flex flex-col leading-none">
        <span
          className={`font-grotesk text-lg font-bold tracking-tight ${
            dark ? "text-ink-light" : "text-ink"
          }`}
        >
          Nexa
        </span>
        <span className="font-general text-[9px] font-semibold tracking-[0.3em] text-primary">
          VPN
        </span>
      </span>
    )}
  </Link>
);

export default Logo;
