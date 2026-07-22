import {
  FaWindows,
  FaAndroid,
  FaApple,
  FaLinux,
} from "react-icons/fa";
import { SiMacos } from "react-icons/si";

// Download links for the AmneziaWG client (and future native Nexa app).
// TODO: replace "#" with real store / download URLs when available.
export const platformLinks = {
  windows: "#", // TODO: add Windows client download link
  android: "#", // TODO: add Google Play / APK link
  ios: "#", // TODO: add App Store link
  macos: "#", // TODO: add macOS client download link
  linux: "#", // TODO: add Linux client download link
};

export const platforms = [
  {
    id: "windows",
    label: "Windows",
    icon: FaWindows,
    steps: [
      "Установите приложение AmneziaWG.",
      "Скачайте конфигурацию в личном кабинете.",
      "Импортируйте файл или отсканируйте QR-код.",
      "Нажмите кнопку подключения.",
    ],
  },
  {
    id: "android",
    label: "Android",
    icon: FaAndroid,
    steps: [
      "Установите приложение AmneziaWG из магазина.",
      "Скачайте конфигурацию в личном кабинете.",
      "Отсканируйте QR-код или импортируйте файл.",
      "Нажмите кнопку подключения.",
    ],
  },
  {
    id: "ios",
    label: "iOS",
    icon: FaApple,
    steps: [
      "Установите приложение AmneziaWG из App Store.",
      "Скачайте конфигурацию в личном кабинете.",
      "Отсканируйте QR-код камерой приложения.",
      "Нажмите кнопку подключения.",
    ],
  },
  {
    id: "macos",
    label: "macOS",
    icon: SiMacos,
    steps: [
      "Установите приложение AmneziaWG.",
      "Скачайте конфигурацию в личном кабинете.",
      "Импортируйте профиль в приложение.",
      "Нажмите кнопку подключения.",
    ],
  },
  {
    id: "linux",
    label: "Linux",
    icon: FaLinux,
    steps: [
      "Установите клиент AmneziaWG для вашего дистрибутива.",
      "Скачайте конфигурацию в личном кабинете.",
      "Импортируйте профиль командой или через GUI.",
      "Подключитесь к выбранному серверу.",
    ],
  },
];
