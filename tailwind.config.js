/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Outfit', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        void: '#0a0a0f',
        surface: '#12121a',
        border: '#1e1e2e',
        accent: '#00d4aa',
        'accent-dim': '#00d4aa40',
        glow: '#00d4aa20',
      },
      boxShadow: {
        glow: '0 0 40px -10px rgba(0, 212, 170, 0.4)',
        'glow-sm': '0 0 20px -5px rgba(0, 212, 170, 0.3)',
      },
      animation: {
        marquee: 'marquee var(--duration, 40s) linear infinite',
        'marquee-vertical': 'marquee-vertical var(--duration, 40s) linear infinite',
        meteor: 'meteor 5s linear infinite',
        'shimmer-slide': 'shimmer-slide var(--speed, 3s) ease-in-out infinite alternate',
        'spin-around': 'spin-around calc(var(--speed, 3s) * 2) infinite linear',
        'gradient-x': 'gradient-x var(--bg-size, 8s) linear infinite',
        spotlight: 'spotlight 2s ease 0.75s 1 forwards',
        'border-spin': 'border-spin var(--duration, 6s) linear infinite',
        float: 'float 5s ease-in-out infinite',
        fly: 'fly 0.9s ease-in-out infinite',
      },
      keyframes: {
        fly: {
          '0%': { transform: 'translate(0, 0)', opacity: '1' },
          '45%': { transform: 'translate(10px, -10px)', opacity: '0' },
          '55%': { transform: 'translate(-10px, 10px)', opacity: '0' },
          '100%': { transform: 'translate(0, 0)', opacity: '1' },
        },
        'border-spin': {
          to: { transform: 'rotate(360deg)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(calc(-100% - var(--gap, 1rem)))' },
        },
        'marquee-vertical': {
          from: { transform: 'translateY(0)' },
          to: { transform: 'translateY(calc(-100% - var(--gap, 1rem)))' },
        },
        meteor: {
          '0%': { transform: 'rotate(215deg) translateX(0)', opacity: '1' },
          '70%': { opacity: '1' },
          '100%': { transform: 'rotate(215deg) translateX(-500px)', opacity: '0' },
        },
        'shimmer-slide': {
          to: { transform: 'translate(calc(100cqw - 100%), 0)' },
        },
        'spin-around': {
          '0%': { transform: 'translateZ(0) rotate(0)' },
          '15%, 35%': { transform: 'translateZ(0) rotate(90deg)' },
          '65%, 85%': { transform: 'translateZ(0) rotate(270deg)' },
          '100%': { transform: 'translateZ(0) rotate(360deg)' },
        },
        'gradient-x': {
          to: { backgroundPosition: 'var(--bg-size, 300%) 0' },
        },
        spotlight: {
          '0%': { opacity: '0', transform: 'translate(-72%, -62%) scale(0.5)' },
          '100%': { opacity: '1', transform: 'translate(-50%,-40%) scale(1)' },
        },
      },
    },
  },
  plugins: [],
};
