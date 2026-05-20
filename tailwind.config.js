/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        luxury: {
          black: "#0A0A0A",
          charcoal: "#121212",
          gold: "#C5A059",
          goldLight: "#E2C99B",
          blue: "#0A2463",
          blueLight: "#1E3A8A",
          accent: "#B8860B",
        },
      },
      fontFamily: {
        playfair: ['var(--font-playfair)', 'serif'],
        inter: ['var(--font-inter)', 'sans-serif'],
      },
      backgroundImage: {
        'luxury-gradient': 'linear-gradient(to bottom, rgba(10,10,10,0.8), rgba(10,10,10,0.95))',
        'aquarium-glow': 'radial-gradient(circle at center, rgba(10,36,99,0.4) 0%, rgba(10,10,10,1) 70%)',
      },
    },
  },
  plugins: [],
}
