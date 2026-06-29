/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        primary: ['"Segoe UI"', '"Open Sans"', 'Arial', 'sans-serif'],
      },
      colors: {
        'alizarin-crimson': '#ed000f',
        'athens-gray': '#f7f8fa',
        'athens-border': '#eef0f3',
        'ghost': '#c9ced7',
        'ghost-dark': '#687386',
        'iron': '#d9dde5',
        'charade': '#344054',
        'shark': '#1f2430',
        'bunker': '#111827',
        'salem': '#0f9f4f',
        'mountain-meadow': '#10c463',
        'tenn': '#c98200',
        'danger-soft': '#fff0f1',
      }
    },
  },
  plugins: [],
}
