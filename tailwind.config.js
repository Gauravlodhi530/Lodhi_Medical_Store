// tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./src/**/*.{js,ts,jsx,tsx}",
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        // map design tokens to Tailwind color names
        border: "var(--color-border)",
        primary: "var(--color-primary-blue)",
        "primary-dark": "var(--color-dark-blue)",
        secondary: "var(--color-white)",
        "secondary-foreground": "var(--color-primary-blue)",
        success: "var(--color-medical-green)",
        danger: "var(--color-medical-red)",
        accent: "var(--color-accent-yellow)",
        background: "var(--color-background)",
        foreground: "var(--color-primary-text)",
        card: "var(--color-white)",
        "card-foreground": "var(--color-primary-text)"
      },
      borderRadius: {
        lg: "var(--radius-lg)", // 14px as per spec
        md: "var(--radius-md)",
        sm: "var(--radius-sm)"
      },
      boxShadow: {
        soft: "var(--shadow-soft)"
      }
    }
  },
  plugins: []
};
