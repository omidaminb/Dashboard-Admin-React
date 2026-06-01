import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
// https://vite.dev/config/
export default defineConfig({
  resolve: {
    alias: {
      //dirname: اسم مستعار برای مسیر - filename: اسم مستعار برای فایل
      "@assets": path.resolve(__dirname, "./src/assets"),
      "@core": path.resolve(__dirname, "./src/core"),
    },
  },
  server: {
    open: true,
  },
  plugins: [react()],
});
