/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#0B0F14',
          900: '#0B0F14',
          800: '#1A2029',
          700: '#2E3642',
          600: '#4A5361',
          500: '#6B7280',
          400: '#9AA1AC',
          300: '#C9CED6',
          200: '#E4E7EC',
          100: '#F1F3F6',
          50: '#F8F9FB',
        },
        accent: {
          50: '#F2F8FF',
          100: '#E3F0FE',
          200: '#CCE3FC',
          300: '#A8CEF7',
          400: '#78B1EE',
          500: '#4A90DE',
          600: '#2B6CB8',
          700: '#225592',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      backgroundColor: {
        'card-ice': '#F7FAFE',
        'card-blue': '#F2F7FE',
        'card-grey': '#F7F8FA',
      },
      boxShadow: {
        soft: '0 1px 2px rgba(11,15,20,0.04), 0 4px 16px rgba(11,15,20,0.04)',
        lift: '0 2px 4px rgba(11,15,20,0.04), 0 12px 32px rgba(43,108,184,0.10)',
        glow: '0 0 0 1px rgba(74,144,222,0.10), 0 10px 28px -8px rgba(74,144,222,0.28), 0 0 22px rgba(125,211,252,0.16)',
        'chip-glow': '0 0 0 1px rgba(120,177,238,0.35), 0 0 28px rgba(74,144,222,0.18), 0 12px 32px rgba(43,108,184,0.10)',
      },
      maxWidth: {
        content: '72rem',
      },
    },
  },
  plugins: [],
}
