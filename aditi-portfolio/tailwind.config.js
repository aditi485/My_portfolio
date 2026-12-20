/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#FAF9F6",
        sand: "#F1EFEA",
        ink: "#222222",
        // Slightly darker than #777777 so body-size text passes WCAG AA on paper.
        mute: "#6B6B6B",
        line: "#E5E3DF",
        accent: "#4F5D2F", // muted olive
      },
      fontFamily: {
        display: ['"Instrument Serif"', "Georgia", "serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
      },
      maxWidth: { page: "72rem" },
    },
  },
  plugins: [],
};
