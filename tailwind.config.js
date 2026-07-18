/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        cyber: {
          bg: 'var(--cyber-bg)',
          navy: 'var(--cyber-navy)',
          darkBlue: 'var(--cyber-dark-blue)',
          cyan: '#00F5FF',
          blue: '#3B82F6',
          purple: '#8B5CF6',
          white: 'var(--cyber-white)',
          gray: 'var(--cyber-gray)',
          border: 'var(--cyber-border)',
        }
      },
      fontFamily: {
        sans: ['Inter', 'Manrope', 'sans-serif'],
        display: ['Space Grotesk', 'Sora', 'sans-serif'],
        console: ['Fira Code', 'Courier New', 'monospace'],
      },
      animation: {
        'glow-cyan': 'glowCyan 2s infinite ease-in-out',
        'glow-purple': 'glowPurple 2s infinite ease-in-out',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'grid-move': 'gridMove 20s linear infinite',
      },
      keyframes: {
        glowCyan: {
          '0%, 100%': { boxShadow: '0 0 5px rgba(0, 245, 255, 0.2), 0 0 15px rgba(0, 245, 255, 0.1)' },
          '50%': { boxShadow: '0 0 15px rgba(0, 245, 255, 0.5), 0 0 30px rgba(0, 245, 255, 0.3)' }
        },
        glowPurple: {
          '0%, 100%': { boxShadow: '0 0 5px rgba(139, 92, 246, 0.2), 0 0 15px rgba(139, 92, 246, 0.1)' },
          '50%': { boxShadow: '0 0 15px rgba(139, 92, 246, 0.5), 0 0 30px rgba(139, 92, 246, 0.3)' }
        },
        gridMove: {
          '0%': { transform: 'translateY(0)' },
          '100%': { transform: 'translateY(50px)' }
        }
      }
    },
  },
  plugins: [],
}
