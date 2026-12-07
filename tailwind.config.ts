import type { Config } from "tailwindcss";

const GEORGIA_STACK = ["Georgia", "'Times New Roman'", "serif"];

export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: GEORGIA_STACK,
        serif: GEORGIA_STACK,
        display: GEORGIA_STACK,
      },
    },
  },
  plugins: [],
} satisfies Config;
