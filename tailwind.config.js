/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        display: "var(--font-display)",
        sans: "var(--font-body)",
        mono: "var(--font-outlier)",
      },
      colors: {
        paper: {
          DEFAULT: "var(--color-paper)",
          2: "var(--color-paper-2)",
          3: "var(--color-paper-3)",
        },
        ink: {
          DEFAULT: "var(--color-ink)",
          2: "var(--color-ink-2)",
          muted: "var(--color-muted)",
        },
        rule: {
          DEFAULT: "var(--color-rule)",
          2: "var(--color-rule-2)",
        },
        accent: {
          DEFAULT: "var(--color-accent)",
          2: "var(--color-accent-2)",
          wash: "var(--color-accent-wash)",
          ink: "var(--color-accent-ink)",
          deep: "var(--color-accent-deep)",
        },
        graphite: {
          DEFAULT: "var(--color-graphite)",
          2: "var(--color-graphite-2)",
          ink: "var(--color-graphite-ink)",
          muted: "var(--color-graphite-muted)",
          rule: "var(--color-graphite-rule)",
        },
      },
    },
  },
  plugins: [],
};
