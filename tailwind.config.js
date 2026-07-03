/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./public/**/*.{html,js}"],
  theme: {
    extend: {
      colors: {
        ink: "#050505",
        panel: "#0b0b0b",
        panel2: "#111111",
        line: "#1c1c1c",
        fg: "#e8e8e8",
        muted: "#8a8a8a",
        term: {
          DEFAULT: "#4ade80",
          dim: "#22c55e",
          deep: "#16a34a",
        },
      },
      fontFamily: {
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
        sans: ['"Space Grotesk"', "system-ui", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 24px rgba(74,222,128,0.45)",
        "glow-sm": "0 0 12px rgba(74,222,128,0.35)",
      },
      keyframes: {
        blink: { "0%,100%": { opacity: "1" }, "50%": { opacity: "0" } },
        scan: { "0%": { transform: "translateY(-100%)" }, "100%": { transform: "translateY(100%)" } },
        floaty: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-8px)" } },
        pulseGlow: { "0%,100%": { opacity: "0.55" }, "50%": { opacity: "1" } },
      },
      animation: {
        blink: "blink 1.1s step-end infinite",
        scan: "scan 6s linear infinite",
        floaty: "floaty 5s ease-in-out infinite",
        pulseGlow: "pulseGlow 2.6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
