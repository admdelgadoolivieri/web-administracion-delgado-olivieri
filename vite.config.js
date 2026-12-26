import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { viteSingleFile } from "vite-plugin-singlefile";

export default defineConfig(({ mode }) => {
  const isSingle = mode === "single";
  return {
    base: "./",
    plugins: isSingle ? [react(), viteSingleFile()] : [react()],
    build: {
      assetsInlineLimit: isSingle ? 10000000 : 4096,
      cssCodeSplit: !isSingle,
    },
  };
});
