import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Editorial dark palette. Token names are unchanged so every section reads the same tokens.
        paper: "#0E0E10", // deepest charcoal page background
        card: "#1A1A1F", // raised charcoal surface
        ink: "#F5F4F0", // main text, warm off-white
        muted: "#8C8A85", // secondary text, one warm grey
        line: "#2E2E36", // hairlines
        accent: "#FF5A36", // single vermilion accent: CTA dot, hover, emphasis
        night: "#16161A", // intermediate charcoal surface
        nightline: "#2E2E36", // subtle hairline borders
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
