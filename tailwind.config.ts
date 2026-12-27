import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#F1F0ED",
        card: "#F9F8F6",
        ink: "#242321",
        muted: "#6B6863",
        line: "#D9D7D2",
        accent: "#55534F",
        night: "#201F1D",
        nightline: "#3B3936",
        sand: "#ABA8A1",
        glow: "#CCC9C3",
      },
      fontFamily: {
        serif: ['"Instrument Serif"', "Georgia", "serif"],
        sans: ['"Inter Variable"', "Inter", "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono Variable"', "ui-monospace", "monospace"],
      },
      transitionTimingFunction: {
        editorial: "var(--ease-editorial)",
      },
    },
  },
  plugins: [],
};

export default config;
