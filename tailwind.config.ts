import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Dark base. Token names stay the same so components keep working.
        paper: "#0A0A0A", // page background
        card: "#141414", // raised surface (cards, mockups)
        ink: "#F5F5F5", // main text
        muted: "#878787", // secondary text
        line: "#1F1F1F", // hairlines
        accent: "#89AACC", // highlight blue, used only for accents and hover
        night: "#141414", // raised surface
        nightline: "#1F1F1F", // hairlines
        sand: "#878787", // secondary text
        glow: "#89AACC", // highlight blue
      },
      fontFamily: {
        serif: ['"Instrument Serif"', "Georgia", "serif"],
        sans: ['"Inter Variable"', "Inter", "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono Variable"', "ui-monospace", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
