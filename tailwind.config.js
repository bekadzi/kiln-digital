/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        surface: {
          DEFAULT: "#FFFFFF",
          dim: "#FAFAFA",
          dark: "#14171B",
          darkDim: "#0B0D10",
        },
        ink: {
          DEFAULT: "#0F1115",
          dim: "#5B6169",
          light: "#F4F5F7",
          lightDim: "#B4B9C2",
        },
        line: {
          DEFAULT: "#E4E4E7",
          dark: "#23262B",
        },
        accent: {
          DEFAULT: "#3B5BFD",
          dim: "#EEF1FF",
          dark: "#2A3FCC",
        },
        good: "#16A34A",
        warn: "#D97706",
        bad: "#DC2626",
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      borderRadius: {
        sharp: "4px",
      },
      boxShadow: {
        panel: "0 1px 2px rgba(15,17,21,0.04)",
      },
    },
  },
  plugins: [],
};
