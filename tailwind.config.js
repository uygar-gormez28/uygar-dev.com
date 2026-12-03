/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: {
          primary: '#08090D',
          secondary: '#101116',
          surface: '#15161E',
          elevated: '#1A1C26',
        },
        brand: {
          plum: '#86396E',
          terracotta: '#B84A58',
          orange: '#F97316',
          ember: '#EA580C',
          espresso: '#1C1412',
          cocoa: '#291A16',
          umber: '#43281E',
        },
        content: {
          primary: '#F5F6FA',
          secondary: '#A4A8B8',
          muted: '#73798B',
        },
      },
      fontFamily: {
        heading: ['Space Grotesk', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
        outfit: ['Outfit', 'sans-serif'],
      },
      maxWidth: {
        'container': '1240px',
      },
    },
  },
  plugins: [],
};
