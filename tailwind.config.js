/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        midnight: {
          950: '#040814',
          900: '#070D1F',
          800: '#0B1530',
          700: '#122147',
        },
        warm: {
          50: '#FAFBFD',
          100: '#F3F6FA',
          200: '#E2E8F0',
        },
        navy: {
          900: '#0F294A',
          800: '#1E3A8A',
          700: '#1D4ED8',
        },
        electric: {
          400: '#60A5FA',
          500: '#3B82F6',
          600: '#2563EB',
        },
        orchid: {
          400: '#A78BFA',
          500: '#8B5CF6',
          600: '#6D28D9',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        glass: '0 8px 30px rgba(15, 41, 74, 0.08), 0 1px 3px rgba(15, 41, 74, 0.05)',
        'glass-dark': '0 8px 32px rgba(2, 6, 23, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.08)',
        'glow-blue': '0 10px 30px -8px rgba(37, 99, 235, 0.35)',
        'glow-purple': '0 10px 32px -8px rgba(139, 92, 246, 0.35)',
      },
      animation: {
        'gradient-slow': 'gradientShift 14s ease infinite',
        'float-slow': 'floatY 6s ease-in-out infinite',
      },
      keyframes: {
        gradientShift: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        floatY: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
};
