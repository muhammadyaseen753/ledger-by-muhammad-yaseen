/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#EEF1F5",
        surface: "#FFFFFF",
        ink: "#161D33",
        "ink-soft": "#4B5468",
        line: "#DDE2EA",
        accent: {
          DEFAULT: "#5B4FE8",
          soft: "#EDEBFD",
        },
        amber: {
          DEFAULT: "#F5A524",
          soft: "#FDF1DC",
        },
        sage: {
          DEFAULT: "#1F9D6B",
          soft: "#E1F5EC",
        },
        rose: {
          DEFAULT: "#E4483F",
          soft: "#FBEAE9",
        },
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        body: ["'IBM Plex Sans'", "sans-serif"],
        mono: ["'IBM Plex Mono'", "monospace"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(22, 29, 51, 0.06), 0 1px 12px rgba(22, 29, 51, 0.05)",
      },
      borderRadius: {
        card: "10px",
      },
    },
  },
  plugins: [],
};
