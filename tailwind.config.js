/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}", // Tous les fichiers dans src/
    "./public/index.html", // Fichier HTML principal
  ],
  theme: {
    extend: {
      colors: {
        primary: '#4F46E5',
        secondary: '#10B981',
        accent: '#F59E0B',
      },
    },
  },
  plugins: [],
  safelist: [
    'bg-indigo-600',
    'bg-gray-50',
    'bg-gray-100',
    'bg-white',
    'text-white',
    'p-4',
    'px-6',
    'py-3',
    // Ajoute d'autres classes utilisées dans Home.jsx si nécessaire
  ],
};