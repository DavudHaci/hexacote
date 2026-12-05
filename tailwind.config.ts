import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ["var(--font-fraunces)", "Georgia", "serif"],
        sans: ["var(--font-jakarta)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains)", "monospace"],
      },
      colors: {
        ivory: {
          50: "#fcfbf8",
          100: "#f7f4ed",
          200: "#ede7da",
          300: "#ded5c1",
        },
        marine: {
          800: "#12243d",
          900: "#0b1729",
          950: "#060e1a",
        },
        racing: {
          50: "#eaf6f1",
          100: "#cdebe0",
          600: "#0d7353",
          700: "#095b41",
          800: "#074733",
        },
      },
    },
  },
  plugins: [],
};

export default config;
