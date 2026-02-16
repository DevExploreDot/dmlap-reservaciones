/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        // ✅ Usamos Inter pero priorizamos que se vea nítida
        sans: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
        // ✅ Playfair Display para el toque de lujo de Casa Çuina
        serif: ['"Playfair Display"', 'serif'],
      },
      colors: {
        primary: {
          DEFAULT: '#C27B2E',
          dark: '#9A6224',
          light: '#D4935E',
        },
        stone: {
          bg: '#FCFAF7',
          50: '#FAFAF9',
          100: '#F5F5F4',
          200: '#E7E5E4',
          300: '#D6D3D1',
          400: '#A8A29E',
          500: '#78716C',
          600: '#57534E',
          800: '#292524',
          900: '#1C1917',
        },
      },
      letterSpacing: {
        // Estos espacios son los que hacen que la fuente no se vea pesada
        'ultra-wide': '0.35em',
        'super-wide': '0.5em',
      },
    },
  },
  plugins: [],
}
