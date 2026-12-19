/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        obsidian: "#0B0B0D",
        surface: "#121215",
        surfaceHover: "#17171B",
        accent: "#F25C19",
        accentHover: "#FF6D2B",
        ink: "#F5F5F7",
        muted: "#B7B9C2",
        hairline: "rgba(255, 255, 255, 0.08)",
      },
      fontFamily: {
        display: ["'Anton'", "'Barlow Condensed'", "sans-serif"],
        condensed: ["'Barlow Condensed'", "sans-serif"],
        sans: ["'Inter'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
    },
  },
  plugins: [],
};
