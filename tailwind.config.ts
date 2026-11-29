import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#F1EDE6", // page background (warm paper)
        card: "#FBF9F5", // lighter surface (mockups)
        ink: "#14120F", // main text
        muted: "#6A645B", // secondary text
        line: "#D8D2C6", // hairlines
        accent: "#1F4A3F", // deep green, used sparingly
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
