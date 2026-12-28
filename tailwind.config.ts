import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Editorial dark palette. Token names are unchanged so every section reads the same tokens.
        paper: "#0A0A0A", // page background, matte black
        card: "#1B1B21", // surface for cards and mockups, lifted off the black
        ink: "#F5F4F0", // main text, warm off-white
        muted: "#8C8A85", // secondary text, one warm grey
        line: "#2E2E36", // hairlines
        accent: "#FF5A36", // single vermilion accent: CTA dot, hover, emphasis
        night: "#111111", // raised surface
        nightline: "#262624", // hairlines
        sand: "#8C8A85", // secondary text
        glow: "#FF5A36", // accent
      },
      fontFamily: {
        display: ['"Barlow Condensed"', "Impact", "sans-serif"],
        serif: ['"Instrument Serif"', "Georgia", "serif"],
        sans: ['"Inter Variable"', "Inter", "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono Variable"', "ui-monospace", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
