/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#00A651',
          dark: '#008540',
          light: '#e6f7ef',
          subtle: '#f0faf5',
        },
        secondary: '#1a1a2e',
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'sans-serif'],
      },
      boxShadow: {
        'brand-sm': '0 1px 3px rgba(0,0,0,0.07)',
        'brand-md': '0 4px 16px rgba(0,0,0,0.08)',
        'brand-lg': '0 8px 32px rgba(0,0,0,0.12)',
        'primary': '0 2px 8px rgba(0,166,81,0.3)',
        'primary-lg': '0 4px 14px rgba(0,166,81,0.4)',
      },
    },
  },
  plugins: [],
};
