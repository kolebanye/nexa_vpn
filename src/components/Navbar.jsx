import clsx from "clsx";
import gsap from "gsap";
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { TiLocationArrow } from "react-icons/ti";
import { HiMenu, HiX } from "react-icons/hi";

import Button from "./Button";
import { navItems } from "../data/navigation";

const NavBar = () => {
  const navigate = useNavigate();
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const navContainerRef = useRef(null);

  const [isNavVisible, setIsNavVisible] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);

  // rAF-throttled scroll handler. It reads scrollY off a ref and only calls
  // setState when a boolean actually flips, so the navbar re-renders a handful
  // of times per session instead of on every scroll frame.
  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;

    const update = () => {
      const y = window.scrollY;
      const scrolled = y > 0;
      const visible = y <= 0 ? true : y < lastY;
      setIsScrolled((prev) => (prev !== scrolled ? scrolled : prev));
      setIsNavVisible((prev) => (prev !== visible ? visible : prev));
      lastY = y;
      ticking = false;
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const el = navContainerRef.current;
    if (isScrolled) el.classList.add("floating-nav");
    else el.classList.remove("floating-nav");
  }, [isScrolled]);

  useEffect(() => {
    gsap.to(navContainerRef.current, {
      y: isNavVisible ? 0 : -100,
      opacity: isNavVisible ? 1 : 0,
      duration: 0.2,
      overwrite: true,
    });
  }, [isNavVisible]);

  const linkClass = isScrolled ? "nav-hover-btn-dark" : "nav-hover-btn";

  return (
    <div
      ref={navContainerRef}
      className="fixed inset-x-0 top-4 z-50 h-16 border-none sm:inset-x-6"
    >
      <header className="absolute top-1/2 w-full -translate-y-1/2">
        <nav className="flex size-full items-center justify-between p-4">
          {/* Nav links */}
          <div className="hidden lg:flex lg:items-center">
            {navItems.map((item, i) => (
              <a
                key={item.href}
                href={item.href}
                className={clsx(linkClass, i === 0 && "!ms-0")}
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Right actions */}
          <div className="flex h-full items-center">
            <div className="hidden items-center gap-3 md:flex">
              <button
                onClick={() => navigate("/login")}
                className={clsx(
                  "font-general text-xs font-semibold uppercase tracking-wide transition-colors",
                  isScrolled
                    ? "text-ink hover:text-primary"
                    : "text-ink-light hover:text-primary-light"
                )}
              >
                Войти
              </button>
              <Button
                to="/register"
                title="Подключить VPN"
                rightIcon={<TiLocationArrow />}
                containerClass="bg-primary"
              />
            </div>

            {/* Mobile toggle */}
            <button
              onClick={() => setIsMobileOpen((p) => !p)}
              aria-label="Меню"
              className={clsx(
                "ml-4 flex size-10 items-center justify-center rounded-full border md:hidden",
                isScrolled
                  ? "border-primary/20 bg-white/70 text-ink"
                  : "border-white/30 bg-white/20 text-ink-light backdrop-blur-sm"
              )}
            >
              {isMobileOpen ? <HiX size={20} /> : <HiMenu size={20} />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile menu */}
      {isMobileOpen && (
        <div className="mx-4 mt-2 rounded-2xl border border-primary/15 bg-white/95 p-5 shadow-glow-sm backdrop-blur-xl md:hidden">
          <ul className="flex flex-col">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setIsMobileOpen(false)}
                  className="block border-b border-ink/5 py-3 font-general text-sm font-semibold uppercase tracking-wide text-ink"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex flex-col gap-3">
            <Button
              to="/register"
              title="Подключить VPN"
              rightIcon={<TiLocationArrow />}
              containerClass="w-full justify-center bg-primary"
              onClick={() => setIsMobileOpen(false)}
            />
            <Button
              to="/login"
              title="Войти"
              containerClass="w-full justify-center bg-background-secondary !text-ink"
              onClick={() => setIsMobileOpen(false)}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default NavBar;
