import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "ZeeGree",
    short_name: "ZeeGree",
    description: "Marketplace for Rakhine",
    start_url: "/",
    display: "browser",
    background_color: "#F6F7F9",
    theme_color: "#E52521",
    icons: [
      {
        src: "/brand/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/brand/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
