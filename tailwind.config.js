/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(220 15% 98%)',
        text: 'hsl(220 15% 20%)',
        accent: 'hsl(280 80% 50%)',
        primary: 'hsl(240 80% 50%)',
        surface: 'hsl(0 0% 100%)',
      },
      borderRadius: {
        'lg': '18px',
        'md': '12px',
        'sm': '8px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(220 15% 50% / 0.1)',
        'hover': '0 6px 16px hsla(220 15% 50% / 0.16)',
      },
      spacing: {
        'lg': '24px',
        'md': '16px',
        'sm': '8px',
        'xl': '32px',
      },
      transitionTimingFunction: {
        'custom': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
      transitionDuration: {
        'fast': '100ms',
        'base': '200ms',
        'slow': '350ms',
      },
    },
  },
  plugins: [],
}