import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './app/components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Alpha Projects industrial palette — dark navy + electric green
        'alpha-green': '#84c440',
        'alpha-green-light': '#a4e35a',
        'alpha-green-dark': '#6aa62f',
        'alpha-navy': '#0c1a26',        // deep page background
        'alpha-navy-light': '#13283a',  // raised panels / cards
        'alpha-navy-soft': '#1b3346',   // hover / borders
        'alpha-steel': '#9fb3c0',       // muted body text on dark
        'alpha-steel-dark': '#5e7585',  // dimmer captions
        'alpha-line': '#1f3a4d',        // hairline borders on dark
        'alpha-white': '#f4f8fb',
        'alpha-ink': '#0a141d',
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-alpha': 'linear-gradient(135deg, #0c1a26 0%, #13283a 60%, #0c1a26 100%)',
        'gradient-green': 'linear-gradient(135deg, #84c440 0%, #6aa62f 100%)',
        'gradient-hero': 'linear-gradient(160deg, #0a141d 0%, #0c1a26 45%, #13283a 100%)',
      },
      animation: {
        'fade-in': 'fadeIn 0.8s ease-in-out',
        'slide-up': 'slideUp 0.8s ease-out',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
}
export default config
