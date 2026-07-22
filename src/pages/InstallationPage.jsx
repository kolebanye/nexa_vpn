import { Link } from "react-router-dom";
import { HiArrowLeft } from "react-icons/hi";

import Logo from "../components/Logo";
import Installation from "../components/Installation";

const InstallationPage = () => (
  <main className="relative min-h-dvh w-screen overflow-x-hidden bg-background">
    <header className="flex items-center justify-between p-6 sm:px-10">
      <Logo />
      <Link
        to="/"
        className="flex items-center gap-2 font-general text-xs font-semibold uppercase tracking-wide text-ink-soft transition-colors hover:text-primary"
      >
        <HiArrowLeft /> На главную
      </Link>
    </header>
    <Installation />
  </main>
);

export default InstallationPage;
