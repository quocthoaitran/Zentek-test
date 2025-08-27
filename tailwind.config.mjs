/** @type {import('tailwindcss').Config} */
const config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./lib/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "var(--color-bg, #ffffff)",
        surface: "var(--color-surface, #f8fafc)",
        text: "var(--color-text, #0f172a)",
        primary: {
          DEFAULT: "var(--color-primary, #0b5cff)",
          50: "var(--color-primary-50, #eff6ff)",
          100: "var(--color-primary-100, #dbeafe)",
          200: "var(--color-primary-200, #bfdbfe)",
          300: "var(--color-primary-300, #93c5fd)",
          400: "var(--color-primary-400, #60a5fa)",
          500: "var(--color-primary-500, #3b82f6)",
          600: "var(--color-primary-600, #2563eb)",
          700: "var(--color-primary-700, #1d4ed8)",
          800: "var(--color-primary-800, #1e40af)",
          900: "var(--color-primary-900, #1e3a8a)",
        },
        neutral: {
          DEFAULT: "var(--color-neutral, #64748b)",
          50: "var(--color-neutral-50, #f8fafc)",
          100: "var(--color-neutral-100, #f1f5f9)",
          200: "var(--color-neutral-200, #e2e8f0)",
          300: "var(--color-neutral-300, #cbd5e1)",
          400: "var(--color-neutral-400, #94a3b8)",
          500: "var(--color-neutral-500, #64748b)",
          600: "var(--color-neutral-600, #475569)",
          700: "var(--color-neutral-700, #334155)",
          800: "var(--color-neutral-800, #1f2023)",
          900: "var(--color-neutral-900, #0f172a)",
        },
        yellow: {
          DEFAULT: "var(--color-yellow, #f59e0b)",
          50: "var(--color-yellow-50, #fef9c3)",
          100: "var(--color-yellow-100, #fef08a)",
          200: "var(--color-yellow-200, #fde047)",
          300: "var(--color-yellow-300, #facc15)",
          400: "var(--color-yellow-400, #ffe8ab)",
          450: "var(--color-yellow-450, #ffc700)",
          500: "var(--color-yellow-500, #ffc700)",
          600: "var(--color-yellow-600, #c79b12)",
          700: "var(--color-yellow-700, #854d0e)",
          800: "var(--color-yellow-800, #7c2d12)",
          900: "var(--color-yellow-900, #7c2d12)",
        },
        success: "var(--color-success, #16a34a)",
        warning: "var(--color-warning, #f59e0b)",
        danger: "var(--color-danger, #dc2626)",
        info: "var(--color-info, #0ea5e9)",

        headerBg: "var(--color-header-bg)",
        headerText: "var(--color-header-text)",
      },
    },
  },
  plugins: [],
};

export default config;
