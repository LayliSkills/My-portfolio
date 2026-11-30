/** @type {import('tailwindcss').Config} */

// Colours come from CSS variables (see src/index.css) so the same classes
// work in both dark and light mode. "white" means "foreground" and "ink"
// means "background": they swap when the theme changes.
const v = (name) => `rgb(var(--c-${name}) / <alpha-value>)`;

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Outfit"', "sans-serif"],
        sans: ['"Manrope"', "sans-serif"],
      },
      colors: {
        white: v("fg"),
        ink: { DEFAULT: v("ink"), 900: v("ink-900"), 800: v("ink-800"), 700: v("ink-700") },
        jade: { DEFAULT: v("jade"), soft: v("jade-soft"), deep: v("jade-deep") },
        neutral: {
          200: v("n200"), 300: v("n300"), 400: v("n400"), 500: v("n500"), 600: v("n600"),
        },
      },
    },
  },
  plugins: [],
};
