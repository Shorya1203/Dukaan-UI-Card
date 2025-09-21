/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // Add your custom styles here
      colors: {
        blue: {
          700: "#0000FF"
        }, // ← Added missing comma here
        // Add more custom colors
      }
    },
  }, // ← Also added missing comma here (optional but good practice)
  plugins: [],
}