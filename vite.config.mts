import { defineConfig } from "vite";

export default defineConfig({
  build: {
    // Keep the browser support of 1.0.x: newer Vite versions raise the default.
    target: ["es2020", "edge88", "firefox78", "chrome87", "safari14"],
    lib: {
      entry: "src/index.ts",
      name: "ShareKit",
      formats: ["es", "cjs", "iife"],
      fileName: (format) => {
        if (format === "es") return "index.esm.js";
        if (format === "cjs") return "index.cjs.js";
        return "index.min.js";
      },
    },
    minify: "terser",
  },
});
