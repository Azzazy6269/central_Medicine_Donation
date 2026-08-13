/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#10241E',
        surface: '#F5F7F6',
        card: '#FFFFFF',
        primary: {
          DEFAULT: '#146356',
          light: '#1C8A76',
          dark: '#0C4238',
          50: '#EAF3F1',
        },
        accent: {
          DEFAULT: '#C2780C',
          light: '#F0A93D',
        },
        danger: {
          DEFAULT: '#B3432E',
          light: '#F5E4E0',
        },
        muted: '#5C6B66',
        line: '#E1E6E4',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(16, 36, 30, 0.06), 0 1px 12px rgba(16, 36, 30, 0.04)',
      },
      borderRadius: {
        xl: '0.875rem',
      },
    },
  },
  plugins: [],
};
