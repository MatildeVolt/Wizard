import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: "#ff0000", // The 032c Red
                secondary: "#000000", // Black
                success: "#00ff00", // Neon Green
                background: "#ffffff", // White
                surface: "#f2f2f2", // Light Grey
                electric: "#2934D0", // Electric Blue
            },
            fontFamily: {
                sans: ["var(--font-inter)", "sans-serif"],
                mono: ["var(--font-jetbrains-mono)", "monospace"],
            },
            borderRadius: {
                DEFAULT: "0px", // Strict 0 radius
                none: "0px",
            },
            spacing: {
                '100': '25rem',
                '128': '32rem',
            },
        },
    },
    plugins: [],
};
export default config;
