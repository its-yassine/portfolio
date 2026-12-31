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
        night: "#1B1814", // raised surface on dark sections
        nightline: "#322D26", // hairlines on dark sections
        sand: "#A8A093", // secondary text on dark sections
        glow: "#8FC4B3", // accent green, lightened for dark backgrounds
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans Variable"', "system-ui", "sans-serif"],
        sans: ['"Plus Jakarta Sans Variable"', "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono Variable"', "ui-monospace", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
