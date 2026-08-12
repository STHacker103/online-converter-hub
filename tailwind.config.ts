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
        paper: {
          DEFAULT: "#F6F3EC",
          deep: "#EFEBE3",
          mid: "#E7E1D6",
        },
        ink: {
          DEFAULT: "#12151C",
          soft: "#2C3240",
          mute: "#5E6573",
          faint: "#8B9184",
        },
        jade: {
          DEFAULT: "#0F6E56",
          bright: "#178A6B",
          deep: "#0A4F3D",
          mist: "#E7F4EF",
          glow: "#B8E0D2",
        },
        gold: {
          DEFAULT: "#C9A14A",
          bright: "#E0B85C",
          mist: "#F6EED8",
        },
        navy: {
          DEFAULT: "#0C121C",
          mid: "#161D2A",
          line: "#232B3A",
        },
        line: {
          DEFAULT: "#E3DDD2",
          strong: "#D4CDC0",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      boxShadow: {
        soft: "0 1px 2px rgba(18,21,28,0.04), 0 16px 40px -16px rgba(18,21,28,0.12)",
        lift: "0 8px 28px -10px rgba(18,21,28,0.16)",
        glow: "0 0 0 1px rgba(15,110,86,0.08), 0 18px 50px -20px rgba(15,110,86,0.35)",
        inset: "inset 0 1px 0 rgba(255,255,255,0.65)",
      },
      borderRadius: {
        "2xl": "1.25rem",
        "3xl": "1.75rem",
        "4xl": "2.25rem",
      },
      maxWidth: {
        site: "1180px",
      },
      backgroundImage: {
        "radial-fade":
          "radial-gradient(1200px 600px at 50% -10%, rgba(15,110,86,0.10), transparent 60%)",
        "gold-fade":
          "radial-gradient(800px 400px at 80% 20%, rgba(201,161,74,0.12), transparent 55%)",
        grain:
          "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.45'/%3E%3C/svg%3E\")",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "float-slow": {
          "0%, 100%": { transform: "translateY(0px) rotate(-2deg)" },
          "50%": { transform: "translateY(-14px) rotate(2deg)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        pulseRing: {
          "0%": { transform: "scale(0.9)", opacity: "0.7" },
          "100%": { transform: "scale(1.35)", opacity: "0" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "float-slow": "float-slow 8s ease-in-out infinite",
        shimmer: "shimmer 2.2s linear infinite",
        "fade-up": "fade-up 0.7s ease both",
        pulseRing: "pulseRing 1.6s ease-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
