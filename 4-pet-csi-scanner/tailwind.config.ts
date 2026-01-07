import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // CSI 特工風格配色
        'neon-green': '#00FF41',
        'alert-red': '#FF0033',
        'hud-blue': '#00BFFF',
        'cyber-black': '#0A0A0A',
        'cyber-gray': '#1A1A1A',
        'neon-yellow': '#FFFF00',
        'terminal-green': '#00FF00',
        // 危險等級顏色
        'risk-low': '#10B981',
        'risk-medium': '#F59E0B',
        'risk-high': '#EF4444',
        'risk-critical': '#DC2626',
      },
      fontFamily: {
        'hud': ['"Share Tech Mono"', 'monospace'],
        'orbitron': ['"Orbitron"', 'sans-serif'],
      },
      animation: {
        'scan': 'scan 2s linear infinite',
        'pulse-glow': 'pulse-glow 1.5s ease-in-out infinite',
        'typewriter': 'typewriter 0.5s steps(20) infinite',
        'shimmer': 'shimmer 2s infinite',
      },
      keyframes: {
        scan: {
          '0%': { transform: 'translateY(-100%)', opacity: '0' },
          '10%': { opacity: '1' },
          '90%': { opacity: '1' },
          '100%': { transform: 'translateY(100vh)', opacity: '0' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: '0.8', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.1)' },
        },
        typewriter: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
        shimmer: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
      },
    },
  },
  plugins: [],
};
export default config;
