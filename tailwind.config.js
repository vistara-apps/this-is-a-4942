/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg': 'hsl(210 45% 98%)',
        'accent': 'hsl(171 100% 27%)',
        'primary': 'hsl(204 100% 50%)',
        'surface': 'hsl(0 0% 100%)',
        'text-primary': 'hsl(210 50% 10%)',
        'text-secondary': 'hsl(210 40% 30%)',
      },
      borderRadius: {
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
        'xl': '24px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '20px',
        'xl': '32px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(210, 50%, 10%, 0.08)',
        'focus-ring': '0 0 0 3px hsla(204, 100%, 50%, 0.5)',
      },
      animation: {
        'spin-slow': 'spin 3s linear infinite',
      },
    },
  },
  plugins: [],
}