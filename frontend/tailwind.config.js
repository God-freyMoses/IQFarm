/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'smart-green': '#154212',
        'smart-yellow': '#ffb18a',
        primary: '#154212',
        secondary: '#7a5649',
        tertiary: '#642600',
        surface: '#fbf9f1',
        'surface-container': '#efeee5',
        'on-surface': '#1b1c17',
      },
      fontFamily: {
        display: ['"Public Sans"', 'sans-serif'],
        body: ['"Atkinson Hyperlegible Next"', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 30px rgba(21, 66, 18, 0.12)',
      },
    },
  },
  plugins: [],
  safelist: [
    'bg-[#154212]',
    'text-[#ffb18a]',
    'bg-[#ffb18a]',
    'text-[#154212]',
    'bg-[#fbf9f1]',
  ]
}