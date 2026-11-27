import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "#F7F4EC",
        card: "#FBF8F1",
        ink: "#1B1E19",
        forest: {
          DEFAULT: "#23402F",
          deep: "#16291D",
          soft: "#E4E9DE",
        },
        clay: {
          DEFAULT: "#B06A4A",
          deep: "#8B4E33",
          soft: "#EFE2D6",
        },
        moss: "#6B7A60",
        rule: "#DED6C5",
      },
      fontFamily: {
        serif: ["Fraunces", "Georgia", "Times New Roman", "serif"],
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      borderRadius: {
        sm: "3px",
        DEFAULT: "5px",
        md: "7px",
        lg: "10px",
      },
      maxWidth: {
        wrap: "1080px",
      },
    },
  },
  plugins: [],
};

export default config;
