/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#080f2b',
        panel: '#111c4a',
        panelLight: '#182459',
        field: '#1b2455',
        primary: {
          DEFAULT: '#923dff',
          hover: '#7928ea',
          glow: 'rgba(146, 61, 255, 0.35)'
        },
        cyanGlow: '#67e8f9',
        neonGreen: '#34d399',
        gold: '#fbbf24',
        borderLine: 'rgba(154, 169, 255, 0.22)'
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif']
      },
      boxShadow: {
        glass: '0 8px 32px 0 rgba(2, 5, 29, 0.45)',
        glow: '0 0 20px rgba(146, 61, 255, 0.35)',
        cyanGlow: '0 0 15px rgba(103, 232, 249, 0.3)'
      }
    },
  },
  plugins: [],
}
