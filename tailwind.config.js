/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  // Tailwind is adopted alongside the existing Elsewhere CSS, so its utilities
  // use a `tw-` prefix and preflight stays off. Scoped resets live in tw-base.css.
  prefix: 'tw-',
  corePlugins: {
    preflight: false,
  },
  theme: {
    extend: {
      colors: {
        cream: '#F8FAF7',
        sand: '#E8F5F2',
        shell: '#F8FAF7',
        forest: '#087E83',
        'forest-deep': '#233B3B',
        'forest-mid': '#35BFC0',
        'forest-soft': '#E8F5F2',
        'forest-line': '#BDEBE5',
        charcoal: '#233B3B',
        ink: '#233B3B',
        muted: '#4A6B6B',
        'muted-light': '#7FA8A8',
        clay: '#D7C6A5',
        'clay-deep': '#087E83',
        'clay-soft': '#E8F5F2',
        gold: '#D7C6A5',
        line: '#DCECE8',
        'line-strong': '#BDEBE5',
        danger: '#B4473A',
        ocean: '#087E83',
        aqua: '#35BFC0',
        'sea-mist': '#BDEBE5',
        'pale-aqua': '#E8F5F2',
        'warm-ivory': '#F8FAF7',
        'deep-teal': '#233B3B',
        'muted-sand': '#D7C6A5',
      },
      fontFamily: {
        sans: [
          '"Plus Jakarta Sans Variable"',
          '"Plus Jakarta Sans"',
          'ui-sans-serif',
          'system-ui',
          'sans-serif',
        ],
        serif: ['"Instrument Serif"', 'Georgia', '"Times New Roman"', 'serif'],
      },
      boxShadow: {
        soft: '0 18px 50px rgba(25, 42, 34, 0.08)',
        card: '0 12px 34px rgba(25, 42, 34, 0.09)',
        float: '0 26px 70px rgba(15, 35, 27, 0.22)',
        deep: '0 34px 84px rgba(15, 35, 27, 0.28)',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(0.22, 0.61, 0.36, 1)',
        out: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
};
