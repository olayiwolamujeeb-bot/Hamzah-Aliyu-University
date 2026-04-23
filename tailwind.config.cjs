module.exports = {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx,vue}',
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          50: '#f3f7f3',
          100: '#e2ece4',
          200: '#c5d8c9',
          300: '#9fbdab',
          400: '#6f9d80',
          500: '#4e815f',
          600: '#3a694b',
          700: '#2f553e',
          800: '#254533',
          900: '#1d372a',
        },
      },
      fontFamily: {
        display: ['"Poppins"', 'system-ui', 'sans-serif'],
        body: ['"Nunito"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 20px 60px rgba(14, 30, 20, 0.15)',
      },
    },
  },
  plugins: [],
}
