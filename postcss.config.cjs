module.exports = {
  plugins: {
    // Tailwind is loaded via CDN in index.html for this project,
    // so disable the PostCSS tailwind plugin to avoid build-time errors.
    // tailwindcss: {},
    autoprefixer: {},
  },
};
