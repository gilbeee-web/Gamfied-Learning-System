// tailwind.config.js
export default {
  content: [
    "./resources/**/*.blade.php",
    "./resources/**/*.vue",
    "./resources/**/*.js",
    "./storage/framework/views/*.php",
  ],
  theme: {
    extend: {
      screens: {
        tab: { raw: "(min-width: 1024px) and (max-width: 1368px) and (orientation: landscape)" },
      },
    },
  },
  plugins: [],
}
