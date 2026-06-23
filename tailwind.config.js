/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["DM Sans", "sans-serif"],
        aileron: ["Aileron", "sans-serif"],
      },
      colors: {
        brand: {
          blue: "#009de2",
          navy: "#003399",
          dark: "#1e1e1e",
          body: "#3f3f3f",
          muted: "#45546c",
          border: "#edf1f9",
          "border-hover": "#dce2ed",
          bg: "#f8f8f8",
          "bg-active": "#edf1f9",
          "bg-light": "#f5f9ff",
          "info-bg": "#fff9e3",
        },
      },
    },
  },
  plugins: [],
};
