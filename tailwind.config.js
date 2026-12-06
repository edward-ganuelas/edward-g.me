/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Brand colors
        "orange-primary": "#ff9900",
        "blue-link": "#0066ff",
        "dark-bg": "#010617",
        "light-text": "#e6e4e4",
        
        // Semantic aliases for easier use
        "primary": "#ff9900",
        "secondary": "#0066ff",
      },
      fontFamily: {
        "questrial": ["Questrial", "sans-serif"],
        "raleway": ["Raleway", "sans-serif"],
      },
      spacing: {
        // Additional spacing if needed beyond default
      },
      screens: {
        "sm": "375px",   // Mobile
        "md": "768px",   // Tablet
        "lg": "1024px",  // Desktop
        "xl": "1280px",  // Large desktop
        "2xl": "1536px", // Extra large
      },
    },
  },
  darkMode: "class",
  plugins: [],
}
