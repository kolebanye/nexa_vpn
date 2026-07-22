// Tariff plans for Nexa VPN.
// Later these will be fetched from the backend API; keep the shape stable.
//
// price     — итоговая цена за весь срок, ₽
// oldPrice  — цена без скидки (= месячная × число месяцев), null если скидки нет
// perMonth  — цена в пересчёте на месяц, ₽
export const plans = [
  {
    id: "monthly",
    name: "Месяц",
    price: 299,
    oldPrice: null,
    perMonth: 299,
    period: "30 дней",
    devices: "До 3 устройств",
    servers: "Все основные серверы",
    traffic: "Безлимитный трафик",
    support: null,
    highlight: false,
    badge: null,
    cta: "Выбрать тариф",
    route: "/register?plan=monthly",
  },
  {
    id: "quarterly",
    name: "3 месяца",
    price: 749,
    oldPrice: 897, // 299 × 3
    perMonth: 250,
    period: "90 дней",
    devices: "До 5 устройств",
    servers: "Все серверы",
    traffic: "Безлимитный трафик",
    support: "Приоритетная поддержка",
    highlight: true,
    badge: "Популярный",
    cta: "Выбрать тариф",
    route: "/register?plan=quarterly",
  },
  {
    id: "yearly",
    name: "Год",
    price: 2490,
    oldPrice: 3588, // 299 × 12
    perMonth: 208,
    period: "365 дней",
    devices: "До 7 устройств",
    servers: "Все серверы",
    traffic: "Безлимитный трафик",
    support: "Приоритетная поддержка",
    highlight: false,
    badge: null,
    cta: "Выбрать тариф",
    route: "/register?plan=yearly",
  },
];
