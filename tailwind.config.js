/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: {
          deep: '#06110b',
          base: '#08140d',
          surface: '#101915',
          card: '#0f1713',
        },
        green: {
          primary: '#22c55e',
          bright: '#4ade80',
          muted: '#16a34a',
          dim: '#166534',
        },
        text: {
          main: '#e5ffe9',
          secondary: '#9cc9a8',
          muted: '#4a7a58',
        },
      },
      fontFamily: {
        mono: ['"JetBrains Mono"', '"Fira Code"', '"Courier New"', 'monospace'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 20px rgba(74, 222, 128, 0.15)',
        'glow-md': '0 0 40px rgba(74, 222, 128, 0.2)',
        'glow-lg': '0 0 60px rgba(74, 222, 128, 0.25)',
      },
      borderColor: {
        glow: 'rgba(74, 222, 128, 0.18)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'scan': 'scan 8s linear infinite',
      },
      keyframes: {
        scan: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' },
        },
      },
    },
  },
  plugins: [],
}
