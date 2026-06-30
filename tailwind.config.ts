import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#16171b",
          900: "#101115",
          800: "#16171b",
          700: "#1f2127",
          600: "#2a2d35",
          500: "#3a3e48",
        },
        bone: {
          DEFAULT: "#f4f1ea",
          200: "#efeae0",
          300: "#e3ddd0",
        },
        gold: {
          DEFAULT: "#c9a24b",
          light: "#dcbb6a",
          deep: "#a9853a",
        },
        ember: "#d4722c",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-archivo)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        tightest: "-0.04em",
      },
      maxWidth: {
        content: "1180px",
      },
      boxShadow: {
        card: "0 1px 0 0 rgba(255,255,255,0.04) inset, 0 18px 40px -24px rgba(0,0,0,0.6)",
      },
    },
  },
  plugins: [],
};

export default config;
