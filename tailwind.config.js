/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: 'var(--primary)',
          deep: 'var(--primary-deep)',
          glow: 'var(--primary-glow)',
          soft: 'var(--primary-soft)',
        },
        secondary: 'var(--secondary)',
        accent: 'var(--accent)',
        warm: {
          DEFAULT: 'var(--warm)',
          soft: 'var(--warm-soft)',
        },
        foreground: 'var(--foreground)',
        'muted-foreground': 'var(--muted-foreground)',
        background: 'var(--background)',
        card: 'var(--card)',
        border: 'var(--border)',
        input: 'var(--input)',
        success: 'var(--success)',
        destructive: 'var(--destructive)',
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', '"Cairo"', 'system-ui', 'sans-serif'],
        sans: ['"DM Sans"', '"Cairo"', 'system-ui', 'sans-serif'],
        arabic: ['"Cairo"', '"DM Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: 'var(--shadow-soft)',
        card: 'var(--shadow-card)',
        elevated: 'var(--shadow-elevated)',
        glow: 'var(--shadow-glow)',
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'spin-slow': 'spinSlow 18s linear infinite',
        'marquee-fwd': 'marqueeFwd 38s linear infinite',
        'marquee-rev': 'marqueeRev 40s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        spinSlow: {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(360deg)' },
        },
        marqueeFwd: {
          '0%': { transform: 'translate3d(0, 0, 0)' },
          '100%': { transform: 'translate3d(-50%, 0, 0)' },
        },
        marqueeRev: {
          '0%': { transform: 'translate3d(-50%, 0, 0)' },
          '100%': { transform: 'translate3d(0, 0, 0)' },
        },
      },
    },
  },
  plugins: [],
};
