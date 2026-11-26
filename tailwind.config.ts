import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  darkMode: "class",
  theme: {
    extend: {
      screens: {
        // Width at which the TOC rail fits in the right margin beside the
        // centred 720px reading column: (1300 - 720) / 2 >= 240 + 32 + gutter.
        toc: "1300px"
      }
    }
  },
  plugins: []
};

export default config;
