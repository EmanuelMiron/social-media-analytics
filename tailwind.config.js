/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'scale-in': 'scaleIn 0.2s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },
      colors: {
        // Light theme colors
        'light-bg': '#f8f9fa',
        'light-card': '#ffffff',
        'light-text': '#333333',
        'light-text-secondary': '#666666',
        'light-border': '#e1e5e9',
        
        // Dark theme colors
        'dark-bg': '#121212',
        'dark-card': '#1e1e1e',
        'dark-text': '#f5f5f5',
        'dark-text-secondary': '#b0b0b0',
        'dark-border': '#333333',
      },
    },
  },
  plugins: [],
}