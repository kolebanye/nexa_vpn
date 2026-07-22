// Centralised media paths for Nexa VPN.
// These are resolved at runtime; when a file is missing, components fall back
// to animated CSS placeholders (see `MediaVideo` / `.media-fallback`).
//
// Drop real assets into /public to replace the placeholders — no code changes
// required. See README "Необходимые медиафайлы" for the full checklist.

export const heroVideos = [
  "/videos/hero-network-1.mp4",
  "/videos/hero-network-2.mp4",
  "/videos/hero-devices.mp4",
  "/videos/hero-servers.mp4",
];

export const featureVideos = {
  protocol: "/videos/feature-protocol.mp4",
  map: "/videos/feature-map.mp4",
  devices: "/videos/hero-devices.mp4",
  speed: "/videos/feature-speed.mp4",
  dashboard: "/videos/feature-dashboard.mp4",
  support: "/videos/hero-network-2.mp4",
};

export const images = {
  logo: "/images/logo.svg",
  worldMap: "/images/world-map.svg",
  vpnPhone: "/images/vpn-phone.webp",
  vpnLaptop: "/images/vpn-laptop.webp",
  serverRoom: "/images/server-room.webp",
  installation: "/images/installation.webp",
  about: "/images/vpn-about.webp",
  story: "/images/vpn-connect.webp",
  contactDevice1: "/images/contact-device-1.webp",
  contactDevice2: "/images/contact-device-2.webp",
};

// Poster shown while a hero/feature video is loading (kept light-weight).
export const posters = {
  hero: "/images/world-map.svg",
};
