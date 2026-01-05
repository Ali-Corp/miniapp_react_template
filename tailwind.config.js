/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    fontFamily: {
      sans: ['system-ui', 'sans-serif'],
    },
    extend: {
      colors: {
        primary: {
          DEFAULT: '#1558E8',
          foreground: '#FFFFFF',
        },
        secondary: {
          DEFAULT: '#FF2C2C',
          foreground: '#FFFFFF',
        },
        modalBG: 'rgba(0, 0, 0, 0.6)',
        text: '#1A3263',
        divider: '#F2F4F5',
        stroke: '#AAD2FF',
        success: '#00CA79',
        error: '#F32A2A',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      fontSize: {
        xxs: [
          '0.625rem',
          { lineHeight: '0.75rem', letterSpacing: '0.0125rem' },
        ],
        xs: ['0.75rem', { lineHeight: '1rem', letterSpacing: '0.015rem' }],
        sm: ['0.875rem', { lineHeight: '1.25rem', letterSpacing: '0.0175rem' }],
        base: ['1rem', { lineHeight: '1.5rem', letterSpacing: '0.02rem' }],
        lg: ['1.125rem', { lineHeight: '1.75rem', letterSpacing: '0.0225rem' }],
        xl: ['1.25rem', { lineHeight: '1.75rem', letterSpacing: '0.025rem' }],
        '2xl': ['1.5rem', { lineHeight: '2rem', letterSpacing: '0.03rem' }],
        '3xl': [
          '1.875rem',
          { lineHeight: '2.25rem', letterSpacing: '0.0375rem' },
        ],
        '4xl': ['2.25rem', { lineHeight: '2.5rem', letterSpacing: '0.045rem' }],
        '5xl': ['3rem', { lineHeight: '1', letterSpacing: '0.06rem' }],
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
}
