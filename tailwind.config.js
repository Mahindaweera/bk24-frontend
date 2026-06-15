/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        khmerOrange: '#F15A24',
        khmerBlue: '#0054A6'
      }
    },
  },
  plugins: [], // <-- මේක හිස් array එකක් විදිහට මෙහෙම තියෙන්න ඕනේ!
}