import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "DATAPAPA",
    short_name: "DATAPAPA",
    description: "Data Made Affordable",
    start_url: "/",
    display: "standalone",
    background_color: "#F5F0E7",
    theme_color: "#D8C18D",
    orientation: "portrait",
    icons: [
      {
        src: "/datapapa-app-icon.png",
        sizes: "any",
        type: "image/png",
        purpose: "any maskable",
      },
    ],
  };
}
