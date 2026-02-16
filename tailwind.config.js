/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'bg-primary': '#0C0A09',
                'bg-secondary': '#1C1917',
                'accent-gold': '#CA8A04',
                'text-primary': '#FAFAF9',
                'text-secondary': '#A8A29E',
                'border-glass': 'rgba(250, 250, 249, 0.1)',
                'border-gold': 'rgba(202, 138, 4, 0.3)',
            },
            fontFamily: {
                'heading': ['Cormorant', 'serif'],
                'body': ['Montserrat', 'sans-serif'],
            },
        },
    },
    plugins: [],
}
