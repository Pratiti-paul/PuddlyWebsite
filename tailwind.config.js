/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        puddly: {
          bg: '#FFF8FC',
          card: '#FFFFFF',
          pink: '#FF7EB6',
          pinkSoft: '#FFB3D1',
          accent: '#FFD9EA',
          text: '#454545',
          muted: '#777777',
          border: '#F3D7E6',
          button: '#FF5FA2',
          buttonHover: '#F04A92',
        },
      },
      fontFamily: {
        sans: ['"Avenir Next"', 'Nunito', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 18px 60px rgba(255, 126, 182, 0.18)',
        float: '0 22px 70px rgba(255, 95, 162, 0.22)',
      },
    },
  },
  plugins: [],
};
