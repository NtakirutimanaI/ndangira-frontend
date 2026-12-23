/** @type {import('tailwindcss').Config} */
// The stock green/amber/orange/gray names point at theme variables (src/theme/palettes.js),
// so every existing utility class, dashboards included, follows the active theme.
import plugin from 'tailwindcss/plugin';
import { palettes, cssVars, colorRefs } from './src/theme/palettes.js';

const green = colorRefs('green');
const gold = colorRefs('gold');
const ref = (name) => `rgb(var(--${name}) / <alpha-value>)`;

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: { green, amber: gold, orange: gold, gold, gray: colorRefs('gray'), ivory: ref('ivory'), white: ref('white') },
      fontFamily: {
        sans: 'var(--font-sans)',
        display: 'var(--font-display)',
      },
      boxShadow: {
        card: '0 1px 2px rgba(32,40,36,.04), 0 10px 28px -14px rgba(32,40,36,.16)',
        lift: '0 2px 4px rgba(32,40,36,.05), 0 22px 44px -18px rgba(32,40,36,.28)',
      },
    },
  },
  plugins: [
    plugin(({ addBase }) => addBase({
      ':root': cssVars(palettes.forest),
      "[data-theme='skyline']": cssVars(palettes.skyline),
    })),
  ],
};
