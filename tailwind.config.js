/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(220, 20%, 10%)',
        surface: 'hsl(220, 20%, 15%)',
        primary: 'hsl(220, 50%, 50%)',
        secondary: 'hsl(250, 30%, 60%)',
        accent: 'hsl(160, 60%, 55%)',
        textPrimary: 'hsl(220, 10%, 95%)',
        textSecondary: 'hsl(220, 10%, 75%)',
      },
      borderRadius: {
        'xs': '4px',
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
        'xl': '24px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
      },
      boxShadow: {
        'card': '0 4px 16px hsla(0,0%,0%,0.1)',
        'modal': '0 12px 32px hsla(0,0%,0%,0.2)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
}