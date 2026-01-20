import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

// https://vitejs.dev/config/
export default defineConfig({
  server: {
    host: true,          // ✅ allow external access (ngrok)
    port: 8080,
    allowedHosts: [
      "unevanescent-unconsternated-francisca.ngrok-free.dev",
    ".ngrok-free.dev",
    ".ngrok.io",
    ], // ✅ allow ngrok / cloudflare
  },
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
});
