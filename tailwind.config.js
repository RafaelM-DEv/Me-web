/** @type {import('tailwindcss').Config} */
module.exports = {
    darkMode: ["class"],
    content: ["./pages/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
    theme: {
        container: {
            center: true,
            padding: "2rem",
            screens: {
                "2xl": "1400px",
            },
        },
        extend: {
            keyframes: {
                "accordion-down": {
                    from: { height: "0" },
                    to: { height: "var(--radix-accordion-content-height)" },
                },
                "accordion-up": {
                    from: { height: "var(--radix-accordion-content-height)" },
                    to: { height: "0" },
                },
            },
            animation: {
                "accordion-down": "accordion-down 0.2s ease-out",
                "accordion-up": "accordion-up 0.2s ease-out",
            },
            colors: {
                custom: {
                    blue: {
                        500: "#24C0DE",
                        600: "#1c899e",
                        700: "#42405F",
                        900: "#050412",
                    },
                    gray: {
                        200: "#FAFBFD",
                        300: "#F5F4FF",
                        400: "#D4D3DF",
                        500: "#8F8CB5",
                        700: "#625F7E",
                    },
                    green: "#00B16B",
                    red: "#EF4C51",
                    yellow: "#E5BE00",
                },
            },
            fontFamily: {
                sans: "var(--font-montserrat)",
            },
            screens: {
                xs: { raw: "((min-width: 426px))" },
                massive: { raw: "((min-width: 1600px))" },
            },
        },
    },
    plugins: [require("tailwindcss-animate"), require("tailwind-scrollbar")({ nocompatible: true })],
};
