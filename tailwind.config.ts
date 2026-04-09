import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        // ── Customize these colors to match your brand ──
        charcoal: '#2D3748',       // Primary text
        accent: '#4A90D9',         // Primary accent (buttons, links)
        'accent-hover': '#3A7BC8', // Accent hover state
        dark: '#1A202C',           // Dark backgrounds
        light: '#F7FAFC',          // Light backgrounds
        warm: '#E2E8F0',           // Borders, dividers
        'accent-light': '#BEE3F8', // Light accent
        'accent-dark': '#2B6CB0',  // Dark accent
        muted: '#718096',          // Secondary text
      },
      fontFamily: {
        heading: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
export default config
