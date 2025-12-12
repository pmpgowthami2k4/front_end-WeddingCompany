module.exports = {
  content: ['./index.html', './src/**/*.{ts,tsx,js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: '#1f6f8b',
        pale: '#f1fbfd'
      },
      fontFamily: {
        serifDisplay: ['"Playfair Display"', 'serif'],
        ui: ['Inter', 'ui-sans-serif', 'system-ui', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial'],
      }
    },
  },
  plugins: [],
}
