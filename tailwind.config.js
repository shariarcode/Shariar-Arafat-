export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: '#ec2c8c',
        'primary-light': '#f472b6',
        'primary-dark': '#db2777',
        secondary: '#db2777',
        'dark-bg': '#0d1116',
        'dark-surface': '#14181f',
        'dark-card': '#161b22',
        'dark-border': 'rgba(255,255,255,0.08)',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        outfit: ['Outfit', 'sans-serif'],
        space: ['Space Grotesk', 'sans-serif'],
      },
      animation: {
        blink: 'blink 1s step-end infinite',
        'slide-up': 'slide-up 0.5s ease-out forwards',
      },
      keyframes: {
        blink: {
          'from, to': { borderColor: 'transparent' },
          '50%': { borderColor: '#6F42C1' },
        },
        'slide-up': {
          'from': { transform: 'translateY(100%)', opacity: '0' },
          'to': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    }
  },
  plugins: [],
}
