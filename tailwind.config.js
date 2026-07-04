/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        dundaa: {
          navy: "#13284B",
          navy2: "#0B1833",
          coral: "#FF5A4E",
          teal: "#11B7B8",
          magenta: "#FF2F6D",
          burgundy: "#A3263A",
          bg: "#F8FAFC",
          surface: "#FFFFFF",
          muted: "#6B7280",
          border: "rgba(19,40,75,0.10)",
        },
      },
      boxShadow: {
        brand: "0 18px 50px rgba(19, 40, 75, 0.10)",
        brandStrong: "0 28px 80px rgba(19, 40, 75, 0.18)",
        coral: "0 18px 42px rgba(255, 90, 78, 0.25)",
        teal: "0 18px 42px rgba(17, 183, 184, 0.20)",
      },
      backgroundImage: {
        grid: "linear-gradient(rgba(19,40,75,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(19,40,75,0.06) 1px, transparent 1px)",
        brandMesh:
          "radial-gradient(circle at 16% 16%, rgba(255,90,78,0.14), transparent 34%), radial-gradient(circle at 84% 14%, rgba(17,183,184,0.16), transparent 30%), radial-gradient(circle at 72% 86%, rgba(255,47,109,0.10), transparent 34%)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        pulseSoft: {
          "0%, 100%": { opacity: "0.52", transform: "scale(1)" },
          "50%": { opacity: "0.78", transform: "scale(1.04)" },
        },
      },
      animation: {
        float: "float 8s ease-in-out infinite",
        pulseSoft: "pulseSoft 7s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
