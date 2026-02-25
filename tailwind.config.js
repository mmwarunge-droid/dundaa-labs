/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        dundaa: {
          black: "#070707",
          gold: "#D4AF37",
          goldSoft: "#E6C45D",
          ink: "#0f0f10",
        },
      },
      boxShadow: {
        glow: "0 0 30px rgba(212, 175, 55, 0.25)",
        glowStrong: "0 0 45px rgba(212, 175, 55, 0.35)",
      },
      backgroundImage: {
        grid: "radial-gradient(circle at 1px 1px, rgba(212,175,55,0.12) 1px, transparent 0)",
      },
    },
  },
  plugins: [],
};