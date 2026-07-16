import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      // Any fetch("/api/...") from the React app during `npm run dev`
      // gets forwarded to the Spring Boot backend on port 8080.
      // This means the browser only ever talks to localhost:5173,
      // so there are no CORS issues in development.
      "/api": {
        target: "http://localhost:8080",
        changeOrigin: true
      }
    }
  }
});
