import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react({ jsxRuntime: "automatic" })],
  build: {
    outDir: "dist",
    sourcemap: false,
    minify: "esbuild",
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("node_modules")) {
            if (id.includes("react") || id.includes("react-dom")) return "vendor-react";
            if (id.includes("framer-motion")) return "vendor-motion";
            if (id.includes("canvas-confetti")) return "vendor-confetti";
            if (id.includes("lenis")) return "vendor-lenis";
            if (id.includes("react-icons")) return "vendor-icons";
            return "vendor";
          }
        }
      },
      onwarn(warning, defaultHandler) {
        if (warning.code === "MODULE_LEVEL_DIRECTIVE") return;
        defaultHandler(warning);
      }
    }
  }
});
