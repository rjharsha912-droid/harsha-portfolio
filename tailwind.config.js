/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: { ink: "#07070b", panel: "#0d0d14", violet: { glow: "#8b5cf6" }, volt: "#3b82f6" },
      fontFamily: {
        display: ["'Space Grotesk'", "system-ui", "sans-serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      keyframes: {
        float: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-12px)" } },
        blink: { "50%": { opacity: 0 } },
      },
      animation: { float: "float 6s ease-in-out infinite", blink: "blink 1s step-end infinite" },
    },
  },
  plugins: [],
};
