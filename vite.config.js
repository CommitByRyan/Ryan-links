import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";

export default defineConfig({
  plugins: [vue()],
  // 相对路径产物，便于直接以静态文件方式部署到任意静态托管
  base: "./",
});
