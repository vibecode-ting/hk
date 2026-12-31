/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Inter"', '"Noto Sans Myanmar"', "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
      },
      colors: {
        brand: {
          50: "#eef6ff",
          100: "#d9eaff",
          200: "#bcd9ff",
          300: "#8ec0ff",
          400: "#59a0ff",
          500: "#2f7df6",
          600: "#1a5fe0",
          700: "#1649b5",
          800: "#173f93",
          900: "#18386f",
          950: "#11244a",
        },
        ink: {
          50: "#f6f8fb",
          100: "#eceff5",
          200: "#d9dfea",
          300: "#b8c2d4",
          400: "#8896ae",
          500: "#64728b",
          600: "#4b5870",
          700: "#3a455a",
          800: "#1f2838",
          900: "#141b29",
          950: "#0a0f1a",
        },
      },
      boxShadow: {
        card: "0 1px 2px rgba(15,23,42,.06), 0 8px 24px -12px rgba(15,23,42,.12)",
      },
    },
  },
  plugins: [],
};
