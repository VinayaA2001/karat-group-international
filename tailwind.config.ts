import type { Config } from "tailwindcss";

export default {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: "#0B0B0B",
        accent: "#DC2626",
        "accent-2": "#991B1B",
        success: "#DC2626",
        background: "#F7F7F7",
        surface: "#FFFFFF",
        "text-primary": "#0B0B0B",
        "text-secondary": "#52525B",
        border: "#E4E4E7",
        warning: "#DC2626",
        error: "#DC2626",
        sand: "#F4F4F5",
        ink: "#09090B",
        mint: "#FEE2E2",
      },
      fontFamily: {
        sans: ["Poppins", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Poppins", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["IBM Plex Mono", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      boxShadow: {
        soft: "0 12px 32px rgba(15, 26, 43, 0.12)",
        card: "0 8px 20px rgba(15, 26, 43, 0.08)",
        lift: "0 16px 40px rgba(15, 26, 43, 0.16)",
      },
    },
  },
  plugins: [],
} satisfies Config;
