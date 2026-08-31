/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          brown: "#933C24",   // primary buttons / accents
          tan: "#E9BD8C",     // footer links / secondary text
          offwhite: "#F5F5F5",
          dark: "#111111",    // headings
          gray: "#5E5E5E",    // nav text
          lightgray: "#B9B9B9",
        },
      },
      fontFamily: {
        display: ["var(--font-sansita)", "cursive"],
        body: ["var(--font-inter)", "sans-serif"],
        ui: ["var(--font-poppins)", "sans-serif"],
      },
    },
  },
  plugins: [],
};
