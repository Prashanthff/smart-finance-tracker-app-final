/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        'indigo-deep': 'var(--indigo-deep)',
        'indigo-soft': 'var(--indigo-soft)',
        'primary-vibrant': 'var(--primary-vibrant)',
        'accent-vibrant': 'var(--accent-vibrant)',
        'bg-color': 'var(--bg-color)',
        'surface-color': 'var(--surface-color)',
        'card-bg': 'var(--card-bg)',
        'text-primary': 'var(--text-primary)',
        'text-secondary': 'var(--text-secondary)',
        'text-muted': 'var(--text-muted)',
        'border-color': 'var(--border-color)',
        'border-strong': 'var(--border-strong)',
        'emerald': 'var(--emerald)',
        'amber': 'var(--amber)',
        'coral': 'var(--coral)',
        'teal': 'var(--teal)',
        'mint-teal': 'var(--mint-teal)',
        
        // Category colors
        'cat-food': 'var(--cat-food)',
        'cat-food-text': 'var(--cat-food-text)',
        'cat-travel': 'var(--cat-travel)',
        'cat-travel-text': 'var(--cat-travel-text)',
        'cat-bills': 'var(--cat-bills)',
        'cat-bills-text': 'var(--cat-bills-text)',
        'cat-entertainment': 'var(--cat-entertainment)',
        'cat-entertainment-text': 'var(--cat-entertainment-text)',
        'cat-shopping': 'var(--cat-shopping)',
        'cat-shopping-text': 'var(--cat-shopping-text)',
        'cat-health': 'var(--cat-health)',
        'cat-health-text': 'var(--cat-health-text)',
        'cat-education': 'var(--cat-education)',
        'cat-education-text': 'var(--cat-education-text)',
        'cat-other': 'var(--cat-other)',
        'cat-other-text': 'var(--cat-other-text)',
      },
      boxShadow: {
        'custom': 'var(--shadow)',
        'custom-hover': 'var(--shadow-hover)',
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
