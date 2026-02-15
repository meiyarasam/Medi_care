/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: '#3b82f6', // Light Blue (Tailwind Blue-500)
                secondary: '#10b981', // Soft Green (Tailwind Emerald-500)
                accent: '#06b6d4', // Cyan
                neutral: '#f3f4f6', // Light Gray
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
            },
        },
    },
    plugins: [],
}
