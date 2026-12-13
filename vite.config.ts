import { defineConfig } from "vite";
import solid from "vite-plugin-solid";

export default defineConfig({
  base: "/anime",

  plugins: [solid()],

  server: {
    proxy: {
      "/anime/miruro": {
        target: "https://miruro.cx",
        changeOrigin: true,
        secure: true,
        rewrite: (path) => path.replace(/^\/anime\/miruro/, ""),
        headers: {
          "User-Agent":
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36",
          Referer: "https://miruro.cx/",
          Origin: "https://miruro.cx",
        },
      },
    },
  },
});
