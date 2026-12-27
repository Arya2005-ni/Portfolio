/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: {
          DEFAULT: '#F5F2EB',
          alt: '#EDE8DE',
        },
        charcoal: {
          DEFAULT: '#1A1A1A',
        },
      },
      fontFamily: {
        sans: ['Manrope', 'Poppins', 'system-ui', 'sans-serif'],
        display: ['Poppins', 'Manrope', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        editorial: '0 10px 30px -16px rgba(26, 26, 26, 0.25)',
      },
    },
  },
  plugins: [],
};
