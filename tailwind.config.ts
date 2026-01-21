import type { Config } from 'tailwindcss'

export default {
content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
],
theme: {
    extend: {
    animation: {
        'gradient': 'gradient 3s ease infinite',
        'float': 'float 4s ease-in-out infinite',
    },
    keyframes: {
        gradient: {
        '0%': { 'background-position': '0% 50%' },
        '50%': { 'background-position': '100% 50%' },
        '100%': { 'background-position': '0% 50%' },
        },
        float: {
        '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
        '50%': { transform: 'translateY(-20px) rotate(180deg)' },
        }
    },
    },
},
plugins: [],
} satisfies Config