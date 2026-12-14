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
        editorial: {
          bg: '#F5F3EE',
          surface: '#EBE8E0',
          border: '#D8D4CA',
          ink: '#171717',
          muted: '#777777',
          accent: '#315BFF',
          dark: '#111111',
          darkBorder: '#262626',
        },
        brand: {
          50: '#eef2ff',
          100: '#e0e7ff',
          200: '#c7d2fe',
          300: '#a5b4fc',
          400: '#6483ff',
          500: '#315BFF',
          600: '#2548db',
          700: '#1d38b8',
          800: '#192e94',
          900: '#172775',
          950: '#0d1542',
        },
        electric: {
          500: '#315BFF',
          600: '#2548db',
          700: '#1d38b8',
        },
        dark: {
          bg: '#111111',
          surface: '#171717',
          card: '#1C1C1C',
          border: '#262626',
          subtle: '#404040'
        }
      },
      fontFamily: {
        display: ['Space Grotesk', 'Syne', 'sans-serif'],
        syne: ['Syne', 'Space Grotesk', 'sans-serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 3s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 15px rgba(20, 184, 166, 0.3)' },
          '100%': { boxShadow: '0 0 30px rgba(99, 102, 241, 0.6)' },
        }
      }
    },
  },
  plugins: [],
}
