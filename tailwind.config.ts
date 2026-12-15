import type { Config } from "tailwindcss";
export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: { extend: { colors: { brand: "#0a56a6", navy: "#06285c", page: "#f4f8fe", ink: "#0a2250" } } },
  plugins: [],
} satisfies Config;
