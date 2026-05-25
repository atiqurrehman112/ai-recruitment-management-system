/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0b1020",
        panel: "#111827",
        line: "#233044",
        brand: "#2dd4bf",
        accent: "#f59e0b"
      },
      boxShadow: {
        glow: "0 20px 80px rgba(45, 212, 191, 0.12)"
      }
    }
  },
  plugins: []
};
