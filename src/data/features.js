import { featureVideos } from "../config/media";

// Bento-grid feature cards for Nexa VPN. `titleParts` renders the accent
// letter(s) via <b> just like the original decorative headings.
export const features = [
  {
    id: "protocol",
    title: "AMNEZIAWG",
    titleParts: ["AMNEZIA", "W", "G"], // middle part gets the accent
    description:
      "Современный VPN-протокол с высокой скоростью и дополнительной маскировкой трафика.",
    video: featureVideos.protocol,
    size: "hero",
  },
  {
    id: "servers",
    title: "GLOBAL SERVERS",
    titleParts: ["GLOBAL SERV", "E", "RS"],
    description:
      "Выбирайте серверы в разных странах и подключайтесь к оптимальной локации.",
    video: featureVideos.map,
    size: "tall",
  },
  {
    id: "devices",
    title: "ALL DEVICES",
    titleParts: ["ALL D", "E", "VICES"],
    description:
      "Используйте одну подписку на Windows, Android, iOS, macOS и Linux.",
    video: featureVideos.devices,
    size: "wide",
  },
  {
    id: "speed",
    title: "HIGH SPEED",
    titleParts: ["HIGH SP", "E", "ED"],
    description:
      "Автоматический выбор менее загруженного сервера и стабильное соединение.",
    video: featureVideos.speed,
    size: "wide",
  },
  {
    id: "control",
    title: "FULL CONTROL",
    titleParts: ["FULL C", "O", "NTROL"],
    description:
      "Управляйте подпиской, устройствами и подключениями через личный кабинет.",
    video: featureVideos.dashboard,
    size: "small",
  },
  {
    id: "support",
    title: "24/7 SUPPORT",
    titleParts: ["24/7 SUPP", "O", "RT"],
    description:
      "Инструкции, база знаний и поддержка через сайт или Telegram.",
    video: featureVideos.support,
    size: "small",
  },
];
