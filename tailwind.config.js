/** @type {import('tailwindcss').Config} */
export default {
    content: ['./index.html', './src/**/*.{ts,tsx}'],
    theme: {
        extend: {
            colors: {
                canvas: '#F7F7F8',
                ink: '#121212',
                surface: '#111111',
                accent: '#00E572',
                blue: '#2563EB',
            },
            fontFamily: {
                sans: ['Manrope', 'sans-serif'],
                mono: ['DM Mono', 'monospace'],
            },
        },
    },
}