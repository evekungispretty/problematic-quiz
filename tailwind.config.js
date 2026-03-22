/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        'neon-magenta': '#ff00ff',
        'neon-cyan': '#00ffff',
        'neon-green': '#39ff14',
        'neon-yellow': '#ffff00',
        'neon-orange': '#ff6600',
        'dark-bg': '#030308',
        'dark-panel': '#0a0a18',
        'dark-card': '#0d0d22',
        'border-glow': 'rgba(255,0,255,0.3)',
      },
      fontFamily: {
        display: ['Orbitron', 'monospace'],
        body: ['Space Grotesk', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      animation: {
        'glitch': 'glitch 0.4s steps(1) infinite',
        'glitch-slow': 'glitch 2s steps(1) infinite',
        'scanline': 'scanline 8s linear infinite',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
        'pulse-glow-cyan': 'pulseGlowCyan 2s ease-in-out infinite',
        'flicker': 'flicker 0.15s infinite',
        'slide-up': 'slideUp 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
        'slide-in-right': 'slideInRight 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
        'fade-in': 'fadeIn 0.6s ease-out',
        'spin-slow': 'spin 8s linear infinite',
        'float': 'float 6s ease-in-out infinite',
        'typing': 'typing 0.05s steps(1) infinite',
        'bar-fill': 'barFill 1.5s cubic-bezier(0.16, 1, 0.3, 1) forwards',
      },
      keyframes: {
        glitch: {
          '0%': { clipPath: 'inset(0 0 95% 0)', transform: 'translateX(-4px)', opacity: '0.8' },
          '20%': { clipPath: 'inset(40% 0 50% 0)', transform: 'translateX(4px)', opacity: '1' },
          '40%': { clipPath: 'inset(70% 0 20% 0)', transform: 'translateX(-2px)', opacity: '0.9' },
          '60%': { clipPath: 'inset(20% 0 70% 0)', transform: 'translateX(3px)', opacity: '1' },
          '80%': { clipPath: 'inset(90% 0 5% 0)', transform: 'translateX(-1px)', opacity: '0.8' },
          '100%': { clipPath: 'inset(0 0 95% 0)', transform: 'translateX(0)', opacity: '1' },
        },
        scanline: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 10px #ff00ff, 0 0 20px #ff00ff, 0 0 40px rgba(255,0,255,0.3)' },
          '50%': { boxShadow: '0 0 20px #ff00ff, 0 0 40px #ff00ff, 0 0 80px rgba(255,0,255,0.5)' },
        },
        pulseGlowCyan: {
          '0%, 100%': { boxShadow: '0 0 10px #00ffff, 0 0 20px #00ffff, 0 0 40px rgba(0,255,255,0.3)' },
          '50%': { boxShadow: '0 0 20px #00ffff, 0 0 40px #00ffff, 0 0 80px rgba(0,255,255,0.5)' },
        },
        flicker: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.8' },
        },
        slideUp: {
          '0%': { transform: 'translateY(30px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideInRight: {
          '0%': { transform: 'translateX(40px)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        barFill: {
          '0%': { width: '0%' },
          '100%': { width: 'var(--bar-width)' },
        },
      },
      backgroundImage: {
        'grid-pattern': `
          linear-gradient(rgba(255,0,255,0.05) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255,0,255,0.05) 1px, transparent 1px)
        `,
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
      backgroundSize: {
        'grid': '40px 40px',
      },
    },
  },
  plugins: [],
}
