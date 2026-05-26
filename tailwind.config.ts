import type { Config } from "tailwindcss"

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        cormorant: ["var(--font-cormorant)", "serif"],
        jost: ["var(--font-jost)", "sans-serif"],
      },
      colors: {
        ivory: "#FEFCF9",
        cream: "#F8F4EE",
        blush: "#F5EAEA",
        rose: "#EDD5D5",
        dusty: "#C5A8A8",
        gold: "#C9A870",
        "gold-light": "#E8D5B0",
        "gold-dark": "#A8875A",
        mocha: "#3D2214",
        charcoal: "#1C1C1E",
      },
      animation: {
        float: "floatAnim 8s ease-in-out infinite",
        "float-slow": "floatAnim 11s ease-in-out infinite 2s",
        "float-mid": "floatAnim 9s ease-in-out infinite 1s",
        "scroll-hint": "scrollHint 2.5s ease-in-out infinite",
      },
      keyframes: {
        floatAnim: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-18px)" },
        },
        scrollHint: {
          "0%, 100%": { transform: "translateY(0px)", opacity: "1" },
          "50%": { transform: "translateY(10px)", opacity: "0.4" },
        },
      },
    },
  },
  plugins: [],
}

export default config
