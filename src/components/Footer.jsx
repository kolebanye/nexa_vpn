import { FaTelegram, FaEnvelope } from "react-icons/fa";
import { Link } from "react-router-dom";

import Logo from "./Logo";
import { footerColumns } from "../data/navigation";

const socialLinks = [
  { href: "https://t.me", icon: <FaTelegram />, label: "Telegram" },
  { href: "mailto:support@nexavpn.app", icon: <FaEnvelope />, label: "Email" },
];

const isInternal = (href) => href.startsWith("/") && !href.startsWith("//");

const FooterLink = ({ href, label, external }) => {
  const cls =
    "font-circular-web text-sm text-ink-soft transition-colors hover:text-primary";
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {label}
      </a>
    );
  }
  // Anchor / hash links use a plain <a>; pure routes use <Link>.
  if (isInternal(href) && !href.includes("#")) {
    return (
      <Link to={href} className={cls}>
        {label}
      </Link>
    );
  }
  return (
    <a href={href} className={cls}>
      {label}
    </a>
  );
};

const Footer = () => {
  return (
    <footer className="w-screen bg-background-secondary py-16 text-ink">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-6">
          {/* Brand */}
          <div className="col-span-2">
            <Logo />
            <p className="mt-4 max-w-xs font-circular-web text-sm text-ink-soft">
              Современный VPN-сервис для быстрого и защищённого подключения.
            </p>
            <div className="mt-5 flex gap-3">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.label}
                  className="flex size-9 items-center justify-center rounded-full border border-primary/20 bg-white text-primary transition-colors hover:bg-primary hover:text-ink-light"
                >
                  {link.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Columns */}
          {footerColumns.map((col) => (
            <div key={col.title}>
              <h4 className="mb-4 font-general text-xs font-bold uppercase tracking-wide text-ink">
                {col.title}
              </h4>
              <ul className="flex flex-col gap-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <FooterLink {...link} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 border-t border-primary/10 pt-6">
          <p className="text-center text-sm font-medium text-ink-soft md:text-left">
            © 2026 Nexa VPN. Все права защищены.
          </p>
          <p className="mt-2 text-center text-xs font-medium text-ink-soft md:text-left">
            Nexa VPN является самостоятельным сервисом и не является официальным
            продуктом Amnezia.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
