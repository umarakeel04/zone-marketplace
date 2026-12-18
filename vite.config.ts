import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath, URL } from "node:url";

export default defineConfig({
  plugins: [react()],
  base: "./",
  build: {
    rollupOptions: {
      input: {
        home: fileURLToPath(new URL("./index.html", import.meta.url)),
        marketplace: fileURLToPath(
          new URL("./zonemarketplace/index.html", import.meta.url),
        ),
      },
    },
  },
});
