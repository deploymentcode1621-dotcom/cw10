import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Ashwini Accident & Neuro Care Center",
    short_name: "Ashwini Neuro Care",
    description: "Brain, spine, stroke and trauma care in Latur",
    start_url: "/",
    display: "standalone",
    background_color: "#fbf8f4",
    theme_color: "#287c73",
    icons: [{ src: "/images/logo.jpeg", sizes: "205x245", type: "image/jpeg" }],
  };
}
