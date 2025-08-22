/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(240 80% 50%)',
        accent: 'hsl(280 80% 50%)',
        bg: 'hsl(220 15% 98%)',
        surface: 'hsl(0 0% 100%)',
        text: 'hsl(220 15% 20%)',
        border: 'hsl(220 15% 90%)',
        muted: 'hsl(220 15% 60%)',
      },
      borderRadius: {
        'sm': '8px',
        'md': '12px',
        'lg': '18px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(220, 15%, 50%, 0.1)',
        'hover': '0 6px 16px hsla(220, 15%, 50%, 0.16)',
      },
    },
  },
  plugins: [],
}