import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        lettuce: "#3a553b",
        green: {
          DEFAULT: "#389a1a",
          bright: "#87e03e",
          pale: "#f0ffe4",
        },
        text: {
          DEFAULT: "#313131",
          muted: "#626262",
        },
        border: {
          DEFAULT: "#e4e4e4",
          light: "#e2e2e2",
        },
        surface: {
          DEFAULT: "#ffffff",
          subtle: "#f6f8fa",
        },
      },
      fontFamily: {
        sans: ["var(--font-geist)", "ui-sans-serif", "system-ui", "sans-serif"],
        brand: ["var(--font-aeonik)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      borderRadius: {
        DEFAULT: "6px",
        lg: "12px",
      },
    },
  },
  plugins: [],
};

export default config;
