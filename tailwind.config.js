export default {
  content: [
  './index.html',
  './src/**/*.{js,ts,jsx,tsx}'
],
  theme: {
    extend: {
      colors: {
        ivory: { DEFAULT: '#F7F3EA', deep: '#F0EADD' },
        forest: { DEFAULT: '#0F3B5F', 700: '#1D4F7A', 900: '#0A2540' },
        sage: '#89A5C4',
        gold: { DEFAULT: '#B18A45', deep: '#7A5D2B', soft: '#D9C59D' },
        charcoal: '#20231F',
        beige: '#E8E0D2',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Manrope', 'system-ui', 'sans-serif'],
      },
      maxWidth: { site: '1360px' },
      transitionTimingFunction: {
        premium: 'cubic-bezier(0.23, 1, 0.32, 1)',
      },
    },
  },
  plugins: [],
}
