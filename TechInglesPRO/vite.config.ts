import path from "path"
import { defineConfig, loadEnv } from "vite"
import react from "@vitejs/plugin-react"

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, ".", "")
  return {
    server: {
      port: 3000,
      host: "0.0.0.0",
      hmr: {
        // Optimize HMR: Reduce hot reload frequency by batching updates
        overlay: false, // Disable error overlay for production-like experience
      },
    },
    plugins: [react()],
    define: {
      "process.env.API_KEY": JSON.stringify(env.GEMINI_API_KEY),
      "process.env.GEMINI_API_KEY": JSON.stringify(env.GEMINI_API_KEY),
    },
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "."),
      },
    },
    // Optimize build performance and reduce unnecessary watching
    watch: {
      // Ignore common directories that don't need watching
      ignored: ["**/node_modules/**", "**/dist/**", "**/.git/**"],
    },
  }
})
