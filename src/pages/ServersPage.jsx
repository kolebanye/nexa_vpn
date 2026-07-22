import { Link } from "react-router-dom";
import { HiArrowLeft } from "react-icons/hi";

import Logo from "../components/Logo";
import Servers from "../components/Servers";

const ServersPage = () => (
  <main className="relative min-h-dvh w-screen overflow-x-hidden bg-surface-dark">
    <header className="flex items-center justify-between p-6 sm:px-10">
      <Logo dark />
      <Link
        to="/"
        className="flex items-center gap-2 font-general text-xs font-semibold uppercase tracking-wide text-ink-light transition-colors hover:text-primary-light"
      >
        <HiArrowLeft /> На главную
      </Link>
    </header>
    <Servers />
  </main>
);

export default ServersPage;
