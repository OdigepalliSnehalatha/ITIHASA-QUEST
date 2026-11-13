/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        vedic: {
          gold: '#FFD700',
          amber: '#F59E0B',
          saffron: '#FF6F00',
          deepOrange: '#E65100',
          crimson: '#880E4F',
          ruby: '#991B1B',
          maroon: '#4A0E17',
          night: '#0B0D17',
          deepBlue: '#0F172A',
          royalBlue: '#1E1B4B',
          emerald: '#064E3B',
          teal: '#0F766E',
          sand: '#FDE68A',
          parchment: '#FEF3C7'
        }
      },
      fontFamily: {
        serif: ['Cinzel', 'Georgia', 'serif'],
        sans: ['Outfit', 'Inter', 'sans-serif']
      },
      animation: {
        'float-slow': 'float 4s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 2.5s ease-in-out infinite',
        'spin-slow': 'spin 12s linear infinite',
        'bounce-short': 'bounceShort 0.6s ease-in-out infinite alternate',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.8', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.05)' },
        },
        bounceShort: {
          '0%': { transform: 'translateY(0)' },
          '100%': { transform: 'translateY(-12px)' },
        }
      }
    },
  },
  plugins: [],
}
