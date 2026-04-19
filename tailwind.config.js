/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50:  '#f0f5f2',
          100: '#d6e8dd',
          200: '#aed1bc',
          300: '#7fb597',
          400: '#559872',
          500: '#3a7d55',
          600: '#2d6343',
          700: '#254f36',
          800: '#1e3f2b',
          900: '#163020',
        },
        sage: '#4a7c5e',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
