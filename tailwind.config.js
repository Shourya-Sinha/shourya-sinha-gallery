/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      opacity: Object.fromEntries(Array.from({ length: 101 }, (_, i) => [i, String(i / 100)])),
      transitionDuration: { 400: '400ms' },
      colors: {
        ink: '#08090D',
        panel: '#101116',
        neon: '#FF174F',
        neon2: '#E5093E',
        burgundy: '#350D1A',
        midnight: '#101D2A',
        snow: '#F5F5F7',
        mute: '#9698A5',
        line: 'rgba(255,255,255,0.12)',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        glow: '0 0 24px rgba(255,23,79,0.35)',
        'glow-lg': '0 0 60px rgba(255,23,79,0.28)',
        glass: 'inset 0 1px 0 rgba(255,255,255,0.08), 0 20px 60px rgba(0,0,0,0.55)',
      },
      animation: {
        float: 'float 7s ease-in-out infinite',
        'float-slow': 'float 11s ease-in-out infinite',
        'pulse-dot': 'pulseDot 2.2s ease-in-out infinite',
        'spin-slow': 'spin 14s linear infinite',
        dash: 'dash 3.2s linear infinite',
        scan: 'scan 5s linear infinite',
      },
      keyframes: {
        float: {
          '0%,100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        pulseDot: {
          '0%,100%': { opacity: '1', boxShadow: '0 0 0 0 rgba(255,23,79,0.55)' },
          '50%': { opacity: '0.75', boxShadow: '0 0 0 9px rgba(255,23,79,0)' },
        },
        dash: { to: { strokeDashoffset: '-240' } },
        scan: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(400%)' },
        },
      },
    },
  },
  plugins: [],
};
