/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all of your component files.
  darkMode: "class",
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    fontFamily: {
        poppinsLight: ["Poppins_300Light"],
        poppinsRegular: ["Poppins_400Regular"],
        poppinsMedium: ["Poppins_500Medium"],
        poppinsSemiBold: ["Poppins_600SemiBold"],
        poppinsExtraBold: ["Poppins_800ExtraBold"],
      },

      colors: {
        // --- Foundations (use with `dark:`) ---
        bg: { DEFAULT: "#F6F3EF", dark: "#0F1113" }, // warm paper / calm dark
        surface: { DEFAULT: "#FFFFFF", dark: "#15181B" }, // cards / sheets
        text: { DEFAULT: "#1B1B1B", dark: "#F2F2F2" }, // primary text
        muted: { DEFAULT: "#6B6B6B", dark: "#B2B2B2" }, // secondary text
        border: { DEFAULT: "#E7E0D9", dark: "#2A2F33" }, // subtle lines

        // --- Accent: warm clay ---
        accent: { DEFAULT: "#C56A52", dark: "#D27A63" },
        "accent-press": { DEFAULT: "#B65F49", dark: "#C66F59" },

        // --- Buttons & focus ---
        "on-accent": { DEFAULT: "#FFFFFF", dark: "#0F1113" },
        focus: { DEFAULT: "#E1A694", dark: "#E7B2A3" },

        // --- “Soft” helpers ---
        "soft-chip": { DEFAULT: "#F0E6DF", dark: "#1C2024" },
      },

      borderRadius: {
        ogt: "18px", // One Good Thing rounded feel
      },
      
  },
  plugins: [
    
  ],
}
