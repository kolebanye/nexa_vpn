// Server network for Nexa VPN. Ping/load are illustrative sample values and
// will be replaced by live data from the backend.
// status: "online" | "medium" | "high" | "maintenance"
export const servers = [
  {
    id: "de-fra",
    country: "Германия",
    city: "Франкфурт",
    flag: "🇩🇪",
    ping: 24,
    load: 38,
    status: "online",
    // position on the schematic map (% of width/height)
    x: 50,
    y: 34,
  },
  {
    id: "fi-hel",
    country: "Финляндия",
    city: "Хельсинки",
    flag: "🇫🇮",
    ping: 31,
    load: 52,
    status: "medium",
    x: 57,
    y: 22,
  },
  {
    id: "nl-ams",
    country: "Нидерланды",
    city: "Амстердам",
    flag: "🇳🇱",
    ping: 27,
    load: 44,
    status: "online",
    x: 47,
    y: 31,
  },
  {
    id: "pl-waw",
    country: "Польша",
    city: "Варшава",
    flag: "🇵🇱",
    ping: 29,
    load: 71,
    status: "high",
    x: 54,
    y: 30,
  },
  {
    id: "us-nyc",
    country: "США",
    city: "Нью-Йорк",
    flag: "🇺🇸",
    ping: 92,
    load: 12,
    status: "maintenance",
    x: 26,
    y: 38,
  },
];

export const statusMeta = {
  online: { label: "Онлайн", color: "var(--success)" },
  medium: { label: "Средняя нагрузка", color: "var(--warning)" },
  high: { label: "Высокая нагрузка", color: "var(--danger)" },
  maintenance: { label: "Технические работы", color: "var(--text-secondary)" },
};
