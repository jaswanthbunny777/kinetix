/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#08090B',
        graphite: '#111317',
        charcoal: '#181B20',
        silver: {
          DEFAULT: '#E8EAED',
          muted: '#9CA3AF',
        },
        electric: {
          DEFAULT: '#3B82F6',
          dim: 'rgba(59, 130, 246, 0.15)',
          glow: 'rgba(59, 130, 246, 0.35)',
        },
        metallic: '#292D33',
      },
      fontFamily: {
        display: ['"Space Grotesk"', '"Syne"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      letterSpacing: {
        'ultra-wide': '0.28em',
        'super-wide': '0.18em',
      },
      backgroundImage: {
        'metallic-sheen':
          'linear-gradient(135deg, #E8EAED 0%, #9CA3AF 50%, #E8EAED 100%)',
        'obsidian-radial':
          'radial-gradient(ellipse at center, #181B20 0%, #08090B 72%)',
      },
    },
  },
  plugins: [],
};
