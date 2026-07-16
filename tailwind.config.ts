import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        void: "#07090D",
        canvas: "#0B0F16",
        elev1: "#111725",
        elev2: "#161E2E",
        elev3: "#1C2740",
        ink: {
          primary: "#E7ECF3",
          secondary: "#9AA4B2",
          tertiary: "#5E6A7D",
          inverse: "#0A0D14",
        },
        brand: {
          DEFAULT: "#4F8BFF",
          hi: "#7AA9FF",
          violet: "#8B5CF6",
          cyan: "#22D3EE",
        },
        sev: {
          critical: "#FF5D6C",
          high: "#FF8A4C",
          medium: "#F4C152",
          low: "#5DD6A7",
          info: "#4F8BFF",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-grotesk)", "var(--font-inter)", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      borderRadius: {
        card: "20px",
        modal: "24px",
        media: "16px",
      },
      backgroundImage: {
        "brand-gradient":
          "linear-gradient(135deg, #4F8BFF 0%, #8B5CF6 55%, #22D3EE 100%)",
        "brand-gradient-soft":
          "linear-gradient(135deg, rgba(79,139,255,0.14) 0%, rgba(139,92,246,0.14) 55%, rgba(34,211,238,0.14) 100%)",
        "grid-fade":
          "radial-gradient(1200px 500px at 20% -10%, rgba(79,139,255,0.15), transparent 60%), radial-gradient(900px 500px at 90% 10%, rgba(139,92,246,0.12), transparent 60%)",
      },
      boxShadow: {
        elev: "0 24px 60px -20px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.04)",
        ring: "0 0 0 2px rgba(79,139,255,0.55), 0 0 0 6px rgba(79,139,255,0.15)",
      },
      keyframes: {
        pulseDot: {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.4", transform: "scale(0.85)" },
        },
        sweep: {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(100%)" },
        },
        drift: {
          "0%, 100%": { transform: "translate3d(0,0,0)" },
          "50%": { transform: "translate3d(2%,-2%,0)" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(6px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        pulseDot: "pulseDot 1.6s ease-in-out infinite",
        sweep: "sweep 2.4s linear infinite",
        drift: "drift 14s ease-in-out infinite",
        fadeUp: "fadeUp 240ms cubic-bezier(0.2,0,0,1) both",
      },
    },
  },
  plugins: [],
};

export default config;
