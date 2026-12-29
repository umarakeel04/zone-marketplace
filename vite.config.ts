import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath, URL } from "node:url";

export default defineConfig({
  plugins: [react()],
  base: "./",
  build: {
    rollupOptions: {
      output: {
        // Both studios import the same core. Keep it cacheable independently
        // of the renderer and the site's own scene definitions.
        manualChunks(id) {
          if (id.endsWith("/three/build/three.core.js")) return "three-core";
        },
      },
      input: {
        home: fileURLToPath(new URL("./index.html", import.meta.url)),
        marketplace: fileURLToPath(
          new URL("./zonemarketplace/index.html", import.meta.url),
        ),
      },
    },
  },
});
