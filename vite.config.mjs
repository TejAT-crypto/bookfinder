import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Replaces the old Create React App (react-scripts) setup.
// Keeps CRA's defaults: dev server on port 3000, production output in build/.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    open: true,
  },
  preview: {
    port: 3000,
  },
  build: {
    outDir: "build",
  },
});
