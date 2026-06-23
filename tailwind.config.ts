import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#080808",
        charcoal: "#0e1110",
        panel: "#111513",
        line: "rgba(255,255,255,0.08)",
        muted: "rgba(255,255,255,0.65)",
        zetech: "#00c853",
        "zetech-soft": "#1f5f34"
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(0, 200, 83, 0.18), 0 20px 70px rgba(0, 0, 0, 0.36)"
      }
    }
  },
  plugins: []
};

export default config;
