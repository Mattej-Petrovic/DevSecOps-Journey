/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        'bg-primary': '#050505',
        'bg-surface': '#0a0e14',
        'bg-card': '#111318',
        'accent': '#10b981',
        'accent-dim': 'rgba(16,185,129,0.15)',
        'border-subtle': 'rgba(255,255,255,0.06)',
        'text-primary': '#e2e8f0',
        'text-muted': '#64748b',
      },
      fontFamily: {
        sans: ['Geist', 'system-ui', 'sans-serif'],
        mono: ['Geist Mono', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
}
