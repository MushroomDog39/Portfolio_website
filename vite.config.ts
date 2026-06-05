import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";

const env = (globalThis as unknown as { process?: { env?: Record<string, string | undefined> } }).process?.env;

export default defineConfig({
  plugins: [vue()],
  base: env?.VITE_BASE_PATH || "/"
});
