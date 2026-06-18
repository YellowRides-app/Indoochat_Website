// tailwind.config.ts
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'brand-blue':   '#1A73E8',
        'brand-green':  '#34A853',
        'brand-yellow': '#FBBC04',
        'brand-red':    '#EA4335',
        'dark-bg':      '#0D1117',
        'text-primary': '#1A1A2A',
        'text-body':    '#5F6368',
      },
      fontFamily: {
        heading: ['"Plus Jakarta Sans"', 'sans-serif'],
        body:    ['Inter', 'sans-serif'],
      },
      animation: {
        'float':        'float 6s ease-in-out infinite',
        'scroll-up':    'scrollUp 20s linear infinite',
        'scroll-down':  'scrollDown 20s linear infinite',
        'count-up':     'countUp 2s ease-out forwards',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-12px)' },
        },
        scrollUp: {
          '0%':   { transform: 'translateY(0)' },
          '100%': { transform: 'translateY(-50%)' },
        },
        scrollDown: {
          '0%':   { transform: 'translateY(-50%)' },
          '100%': { transform: 'translateY(0)' },
        },
      },
    },
  },
}
