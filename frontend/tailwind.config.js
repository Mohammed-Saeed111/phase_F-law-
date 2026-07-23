/** @type {import('tailwindcss').Config} — Legal Luxury (Admin) */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: { extend: {
    colors: {
      surface: { DEFAULT: '#121414', 900: '#0C0E0E', 800: '#161919', 700: '#1B1F1F', 600: '#232727' },
      card: '#1A1C1C',
      gold: { DEFAULT: '#C9A24B', light: '#E3C57E', dark: '#A5822F' },
      ink: { DEFAULT: '#FFFFFF', muted: '#A8AEAE', faint: '#6B7070' },
      ok: '#3FB984', warn: '#E0A93B', danger: '#E05B5B', info: '#5B9BE0',
    },
    fontFamily: {
      serif: ['"IBM Plex Serif"', 'Georgia', 'serif'],
      sans: ['"IBM Plex Sans"', '"IBM Plex Sans Arabic"', 'system-ui', 'sans-serif'],
      arabic: ['"IBM Plex Sans Arabic"', '"IBM Plex Sans"', 'sans-serif'],
      mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
    },
    borderRadius: { DEFAULT: '8px', lg: '8px', xl: '12px', '2xl': '16px' },
    boxShadow: { glass: '0 8px 32px -8px rgba(0,0,0,0.55)', gold: '0 0 32px -8px rgba(201,162,75,0.4)' },
    backgroundImage: { 'gold-radial': 'radial-gradient(circle at 50% 0%, rgba(201,162,75,0.10), transparent 55%)' },
    keyframes: { 'fade-up': { '0%': { opacity: '0', transform: 'translateY(14px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } } },
    animation: { 'fade-up': 'fade-up 0.5s ease-out both' },
  } },
  plugins: [],
};
