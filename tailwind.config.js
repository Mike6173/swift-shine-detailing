/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#1B2A4A',
          light:   '#243659',
          dark:    '#0f1c33',
          50:      '#E8ECF1',
          100:     '#C8D3E4',
        },
        gold: {
          DEFAULT: '#C9A84C',
          light:   '#D4B866',
          dark:    '#a8852e',
        },
        blue: {
          cta:     '#2563EB',
          hover:   '#1d4ed8',
          light:   '#3b82f6',
        },
        silver: '#E8ECF1',
        brand: {
          bg:     '#0d1b2e',
          surface: '#132240',
          card:   'rgba(255,255,255,0.04)',
          border: 'rgba(255,255,255,0.08)',
        },
      },
      fontFamily: {
        heading: ['"Barlow Condensed"', 'sans-serif'],
        body:    ['"Inter"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
