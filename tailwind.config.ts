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
        "on-secondary": "#ffffff",
        "primary-container": "#c15045",
        "on-secondary-fixed-variant": "#2d4b57",
        "primary-fixed-dim": "#ffb4aa",
        "surface": "#fff8f1",
        "on-surface-variant": "#57423f",
        "on-surface": "#1e1b15",
        "tertiary-container": "#926f00",
        "outline-variant": "#dec0bc",
        "primary-fixed": "#ffdad5",
        "on-tertiary-container": "#fffbff",
        "on-secondary-container": "#496774",
        "outline": "#8a716e",
        "on-primary-fixed": "#410001",
        "secondary-fixed": "#c8e7f7",
        "surface-bright": "#fff8f1",
        "error": "#ba1a1a",
        "surface-container": "#f5ede3",
        "secondary": "#45636f",
        "on-tertiary-fixed": "#251a00",
        "inverse-surface": "#343029",
        "surface-variant": "#e9e1d7",
        "on-primary": "#ffffff",
        "on-tertiary": "#ffffff",
        "on-secondary-fixed": "#001f29",
        "tertiary-fixed-dim": "#f5bf22",
        "surface-container-high": "#efe7dd",
        "surface-container-lowest": "#ffffff",
        "on-error": "#ffffff",
        "error-container": "#ffdad6",
        "on-primary-fixed-variant": "#84231c",
        "secondary-container": "#c5e5f4",
        "primary": "#a1382f",
        "surface-tint": "#a43b31",
        "inverse-on-surface": "#f8f0e5",
        "surface-container-highest": "#e9e1d7",
        "tertiary-fixed": "#ffdf98",
        "surface-dim": "#e0d9cf",
        "inverse-primary": "#ffb4aa",
        "on-background": "#1e1b15",
        "on-primary-container": "#fffbff",
        "on-tertiary-fixed-variant": "#5a4300",
        "background": "#fff8f1",
        "surface-container-low": "#faf2e8",
        "secondary-fixed-dim": "#accbda",
        "tertiary": "#745800",
        "on-error-container": "#93000a"
      },
      borderRadius: {
        "DEFAULT": "0.25rem",
        "lg": "0.5rem",
        "xl": "0.75rem",
        "full": "9999px"
      },
      spacing: {
        "gutter": "24px",
        "stack-md": "16px",
        "unit": "8px",
        "container-margin-desktop": "64px",
        "container-margin-mobile": "20px",
        "stack-lg": "32px",
        "stack-sm": "8px"
      },
      fontFamily: {
        "headline-lg": ["Quicksand"],
        "headline-xl": ["Quicksand"],
        "headline-md": ["Quicksand"],
        "body-lg": ["Nunito Sans"],
        "label-lg": ["Nunito Sans"],
        "headline-xl-mobile": ["Quicksand"],
        "body-md": ["Nunito Sans"],
        "label-sm": ["Nunito Sans"]
      },
      fontSize: {
        "headline-lg": ["32px", { lineHeight: "40px", fontWeight: "600" }],
        "headline-xl": ["40px", { lineHeight: "48px", letterSpacing: "-0.02em", fontWeight: "700" }],
        "headline-md": ["24px", { lineHeight: "32px", fontWeight: "600" }],
        "body-lg": ["18px", { lineHeight: "28px", fontWeight: "400" }],
        "label-lg": ["14px", { lineHeight: "20px", letterSpacing: "0.04em", fontWeight: "700" }],
        "headline-xl-mobile": ["32px", { lineHeight: "38px", fontWeight: "700" }],
        "body-md": ["16px", { lineHeight: "24px", fontWeight: "400" }],
        "label-sm": ["12px", { lineHeight: "16px", fontWeight: "600" }]
      }
    },
  },
  plugins: [],
};
export default config;