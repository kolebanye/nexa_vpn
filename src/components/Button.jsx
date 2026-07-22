import clsx from "clsx";
import { Link } from "react-router-dom";

/**
 * Shared button with the original two-layer skew hover animation.
 * Can render as a <button>, an internal <Link> (via `to`), or an anchor
 * (via `href`) while keeping identical styling and motion.
 */
const Button = ({
  id,
  title,
  rightIcon,
  leftIcon,
  containerClass,
  to,
  href,
  onClick,
  type = "button",
}) => {
  const inner = (
    <>
      {leftIcon}
      <span className="relative inline-flex overflow-hidden font-general text-xs font-semibold uppercase tracking-wide">
        <div className="translate-y-0 skew-y-0 transition duration-500 group-hover:translate-y-[-160%] group-hover:skew-y-12">
          {title}
        </div>
        <div className="absolute translate-y-[164%] skew-y-12 transition duration-500 group-hover:translate-y-0 group-hover:skew-y-0">
          {title}
        </div>
      </span>
      {rightIcon}
    </>
  );

  const classes = clsx(
    "group relative z-10 inline-flex w-fit cursor-pointer items-center gap-1 overflow-hidden rounded-full bg-primary px-7 py-3 text-ink-light transition-shadow duration-300 hover:shadow-glow-sm",
    containerClass
  );

  if (to) {
    return (
      <Link id={id} to={to} className={classes} onClick={onClick}>
        {inner}
      </Link>
    );
  }

  if (href) {
    return (
      <a id={id} href={href} className={classes} onClick={onClick}>
        {inner}
      </a>
    );
  }

  return (
    <button id={id} type={type} className={classes} onClick={onClick}>
      {inner}
    </button>
  );
};

export default Button;
