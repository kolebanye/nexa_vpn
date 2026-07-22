import { Link } from "react-router-dom";
import { HiArrowLeft } from "react-icons/hi";

import Logo from "../components/Logo";

/**
 * Lightweight layout for the mock (non-home) routes. The homepage keeps its
 * full cinematic experience; these pages are simple, branded placeholders
 * ready to be wired to the backend later.
 */
const PageShell = ({ title, subtitle, children, maxWidth = "max-w-md" }) => (
  <main className="relative min-h-dvh w-screen overflow-hidden bg-background">
    {/* Ambient brand glow */}
    <div
      className="pointer-events-none absolute -right-40 -top-40 size-[36rem] rounded-full opacity-40 blur-3xl"
      style={{
        background:
          "radial-gradient(circle, rgba(157,140,255,0.6), transparent 60%)",
      }}
      aria-hidden="true"
    />

    <header className="relative z-10 flex items-center justify-between p-6 sm:px-10">
      <Logo />
      <Link
        to="/"
        className="flex items-center gap-2 font-general text-xs font-semibold uppercase tracking-wide text-ink-soft transition-colors hover:text-primary"
      >
        <HiArrowLeft /> На главную
      </Link>
    </header>

    <div className="relative z-10 flex min-h-[calc(100dvh-88px)] items-center justify-center px-6 py-10">
      <div className={`w-full ${maxWidth}`}>
        <div className="mb-8 text-center">
          <h1 className="font-grotesk text-3xl font-bold text-ink">{title}</h1>
          {subtitle && (
            <p className="mt-3 font-circular-web text-ink-soft">{subtitle}</p>
          )}
        </div>
        {children}
      </div>
    </div>
  </main>
);

export default PageShell;
