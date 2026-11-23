/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        apple: {
          bg: '#FBFBFD',
          card: '#FFFFFF',
          text: '#1D1D1F',
          muted: '#86868B',
          blue: '#0071E3',
          'blue-hover': '#0077ED',
          border: 'rgba(0, 0, 0, 0.08)',
          'border-subtle': 'rgba(0, 0, 0, 0.04)',
          gray: '#F5F5F7',
          'dark-card': '#161617',
        },
      },
      fontFamily: {
        sans: [
          'Inter',
          '-apple-system',
          'BlinkMacSystemFont',
          '"SF Pro Text"',
          '"SF Pro Display"',
          '"Plus Jakarta Sans"',
          'system-ui',
          'sans-serif',
        ],
      },
      letterSpacing: {
        'tight-apple': '-0.03em',
        'tighter-apple': '-0.04em',
      },
      boxShadow: {
        'apple-sm': '0 2px 8px rgba(0, 0, 0, 0.04)',
        'apple-card': '0 4px 20px rgba(0, 0, 0, 0.05)',
        'apple-card-hover': '0 14px 40px rgba(0, 0, 0, 0.09)',
        'apple-modal': '0 25px 60px -15px rgba(0, 0, 0, 0.25)',
      },
      backdropBlur: {
        apple: '20px',
      },
    },
  },
  plugins: [],
};
