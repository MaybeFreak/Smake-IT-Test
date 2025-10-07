import type { Config } from "tailwindcss";
import defaultTheme from "tailwindcss/defaultTheme";

export default <Partial<Config>>{
  content: [],
  theme: {
    extend: {
      colors: {
        primary: "#94d600",
      },
    },
  },
  plugins: [],
};
