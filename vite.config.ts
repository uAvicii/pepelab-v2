import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { snapshotPlugin } from "./server/snapshot";

export default defineConfig({
  appType: "mpa",
  plugins: [snapshotPlugin(), react()],
  server: {
    host: "127.0.0.1",
    port: 5180,
    fs: { allow: [".."] },
  },
});
