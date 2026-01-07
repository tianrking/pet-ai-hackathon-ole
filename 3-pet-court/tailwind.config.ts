import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },

        // Courtroom theme colors
        court: {
          wood: "#8B4513",
          "wood-light": "#A0522D",
          "wood-dark": "#654321",
          gold: "#FFD700",
          "gold-light": "#FFEC8B",
          "gold-dark": "#DAA520",
          robe: "#1F2937",
          "robe-light": "#374151",
          parchment: "#F5F5DC",
          "parchment-dark": "#E8E4C9",
        },

        // Verdict colors
        verdict: {
          guilty: "#DC2626",
          "not-guilty": "#059669",
          probation: "#D97706",
        },

        // Crime type colors
        crime: {
          chewing: "#8B5CF6",
          scratching: "#EC4899",
          trash: "#84CC16",
          urination: "#06B6D4",
          theft: "#F59E0B",
          escape: "#6366F1",
        },
      },

      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },

      fontFamily: {
        court: ["Cinzel", "serif"],
        script: ["Playfair Display", "serif"],
        body: ["Inter", "sans-serif"],
      },

      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "scan-line": {
          "0%, 100%": { top: "0%" },
          "50%": { top: "100%" },
        },
        "pulse-glow": {
          "0%, 100%": {
            boxShadow: "0 0 20px rgba(255, 215, 0, 0.5)",
            transform: "scale(1)",
          },
          "50%": {
            boxShadow: "0 0 40px rgba(255, 215, 0, 0.8)",
            transform: "scale(1.05)",
          },
        },
        "fade-in-up": {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "gavel-strike": {
          "0%": { transform: "rotate(-30deg) translateY(-50px)" },
          "50%": { transform: "rotate(30deg) translateY(0)" },
          "100%": { transform: "rotate(0deg) translateY(0)" },
        },
        "scroll-unroll": {
          "0%": { maxHeight: "0px", opacity: "0" },
          "100%": { maxHeight: "2000px", opacity: "1" },
        },
        "float": {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "shake": {
          "0%, 100%": { transform: "translateX(0)" },
          "10%, 30%, 50%, 70%, 90%": { transform: "translateX(-5px)" },
          "20%, 40%, 60%, 80%": { transform: "translateX(5px)" },
        },
        "bounce-in": {
          "0%": { transform: "scale(0)", opacity: "0" },
          "50%": { transform: "scale(1.1)" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
      },

      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "scan-line": "scan-line 2s ease-in-out infinite",
        "pulse-glow": "pulse-glow 2s ease-in-out infinite",
        "fade-in-up": "fade-in-up 0.5s ease-out",
        "gavel-strike": "gavel-strike 0.5s ease-out",
        "scroll-unroll": "scroll-unroll 1.5s ease-out",
        "float": "float 3s ease-in-out infinite",
        "shake": "shake 0.5s ease-in-out",
        "bounce-in": "bounce-in 0.5s ease-out",
      },

      backgroundImage: {
        "wood-gradient":
          "linear-gradient(135deg, #8B4513 0%, #654321 50%, #A0522D 100%)",
        "parchment":
          "linear-gradient(to bottom, #F5F5DC, #E8E4C9, #F5F5DC)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;