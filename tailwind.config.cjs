module.exports = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#0a1628',
          900: '#101d34',
          800: '#1a2744',
        },
        gold: {
          300: '#f4d03f',
          400: '#e0b84a',
          500: '#d4af37',
        },
        saffron: '#ff9933',
        tricolor: {
          saffron: '#ff9933',
          white: '#ffffff',
          green: '#138808',
        },
        surface: '#1e293b',
        textSecondary: '#94a3b8',
      },
      fontFamily: {
        display: ['Sora', 'sans-serif'],
        body: ['Manrope', 'sans-serif'],
      },
      boxShadow: {
        gold: '0 20px 50px rgba(212, 175, 55, 0.25)',
      },
      backgroundImage: {
        'hero-radial':
          'radial-gradient(1200px 600px at 20% 20%, rgba(255, 153, 51, 0.18), transparent 60%), radial-gradient(900px 500px at 75% 35%, rgba(212, 175, 55, 0.22), transparent 65%), radial-gradient(700px 500px at 65% 75%, rgba(19, 136, 8, 0.16), transparent 70%)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '0% 50%' },
          '100%': { backgroundPosition: '100% 50%' },
        },
        glow: {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '0.8' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        shimmer: 'shimmer 8s ease-in-out infinite',
        glow: 'glow 4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
