/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: ["selector", '[data-theme="dark"]'],
  theme: {
    extend: {
      fontFamily: {
        galmuri: ["Galmuri9", "sans-serif"],
        pretendard: ["Pretendard", "sans-serif"],
        tenada: ["Tenada", "sans-serif"],
      },
      // 값은 src/styles/global.css에서 테마별로 정한다
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        "muted-foreground": "var(--muted-foreground)",
        card: "var(--card)",
        accent: "var(--accent)",
        selected: "var(--selected)",
        border: "var(--border)",
        input: "var(--input)",
        ring: "var(--ring)",
        // 어두운 테마에서는 악·고스트처럼 어두운 속성 색이 묻히지 않게 밝기만 올린다
        type: "oklch(max(var(--type-lightness, 0.6), var(--type-min-lightness)) var(--type-chroma, 0) var(--type-hue, 0))",
      },
    },
  },
  plugins: [],
};
