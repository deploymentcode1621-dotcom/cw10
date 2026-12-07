import type { Config } from "tailwindcss";

/**
 * Colour theme — "Soft Sage & Blush"
 *  sage   : calm teal/green  (trust, healing)  – primary
 *  blush  : warm rose        (care, friendliness) – accent
 *  ink    : deep teal-navy   (text, dark sections)
 *  cream  : warm off-white   (page background)
 *  alert  : used ONLY for stroke / emergency
 */
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        sage: {
          50: "#f1faf8",
          100: "#d9f1ec",
          200: "#b4e2d9",
          300: "#85cdc1",
          400: "#55b3a5",
          500: "#369a8d",
          600: "#287c73",
          700: "#23645d",
          800: "#1f504b",
          900: "#1c423f",
        },
        blush: {
          50: "#fff5f7",
          100: "#ffe8ee",
          200: "#ffd0dc",
          300: "#ffa9c0",
          400: "#f57a9c",
          500: "#e85381",
          600: "#cf3568",
        },
        ink: {
          700: "#1d4651",
          800: "#143842",
          900: "#0d2830",
          950: "#081c22",
        },
        cream: "#fbf8f4",
        alert: { 50: "#fff1f1", 500: "#e0413f", 600: "#c92f2d", 700: "#a52322" },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "var(--font-deva)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "var(--font-deva)", "Georgia", "serif"],
      },
      boxShadow: {
        soft: "0 10px 40px -12px rgba(28, 66, 63, 0.18)",
        lift: "0 24px 60px -20px rgba(28, 66, 63, 0.30)",
        glow: "0 0 0 8px rgba(54, 154, 141, 0.12)",
      },
      keyframes: {
        marquee: { "0%": { transform: "translateX(0)" }, "100%": { transform: "translateX(-50%)" } },
        floaty: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-12px)" } },
        ripple: { "0%": { transform: "scale(0.6)", opacity: "0.55" }, "100%": { transform: "scale(2.2)", opacity: "0" } },
        spinSlow: { to: { transform: "rotate(360deg)" } },
        scan: { "0%": { top: "0%" }, "100%": { top: "100%" } },
        ecg: { to: { strokeDashoffset: "0" } },
        blob: {
          "0%,100%": { borderRadius: "58% 42% 55% 45% / 48% 55% 45% 52%" },
          "50%": { borderRadius: "42% 58% 45% 55% / 55% 45% 55% 45%" },
        },
        shine: { "0%,60%": { transform: "translateX(-120%)" }, "100%": { transform: "translateX(120%)" } },
        shimmer: { "0%": { backgroundPosition: "-200% 0" }, "100%": { backgroundPosition: "200% 0" } },
      },
      animation: {
        marquee: "marquee 38s linear infinite",
        floaty: "floaty 6s ease-in-out infinite",
        ripple: "ripple 2.6s ease-out infinite",
        "spin-slow": "spinSlow 22s linear infinite",
        "spin-rev": "spinSlow 30s linear infinite reverse",
        scan: "scan 3.2s ease-in-out infinite alternate",
        blob: "blob 12s ease-in-out infinite",
        shimmer: "shimmer 6s linear infinite",
        shine: "shine 4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
