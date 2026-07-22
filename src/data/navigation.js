// Primary navigation for Nexa VPN. Anchors point to homepage sections.
export const navItems = [
  { label: "Возможности", href: "#features" },
  { label: "Тарифы", href: "#pricing" },
  { label: "Серверы", href: "#servers" },
  { label: "Установка", href: "#installation" },
  { label: "Поддержка", href: "#faq" },
];

export const footerColumns = [
  {
    title: "Сервис",
    links: [
      { label: "Возможности", href: "/#features" },
      { label: "Тарифы", href: "/#pricing" },
      { label: "Серверы", href: "/#servers" },
      { label: "Установка", href: "/#installation" },
    ],
  },
  {
    title: "Пользователям",
    links: [
      { label: "Личный кабинет", href: "/dashboard" },
      { label: "Поддержка", href: "/#faq" },
      { label: "FAQ", href: "/#faq" },
      { label: "Статус серверов", href: "/servers" },
    ],
  },
  {
    title: "Документы",
    links: [
      { label: "Пользовательское соглашение", href: "#" },
      { label: "Политика конфиденциальности", href: "#" },
      { label: "Правила возврата", href: "#" },
    ],
  },
  {
    title: "Контакты",
    links: [
      { label: "Telegram", href: "https://t.me", external: true },
      { label: "support@nexavpn.app", href: "mailto:support@nexavpn.app" },
      { label: "Поддержка", href: "/#faq" },
    ],
  },
];
