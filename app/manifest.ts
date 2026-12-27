import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "VR Mounish Reddy | Computer Science & Full-Stack Engineer Portfolio",
    short_name: "VR Mounish Reddy",
    description: "Official portfolio of VR Mounish Reddy, 3rd-year CSE student specializing in high-performance software architecture, Blockchain & Solidity, Python, and Full-Stack Web Development.",
    start_url: "/",
    display: "standalone",
    background_color: "#070709",
    theme_color: "#070709",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
