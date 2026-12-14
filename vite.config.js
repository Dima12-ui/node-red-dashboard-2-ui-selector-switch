import { resolve } from "path";
import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import cssInjectedByJsPlugin from "vite-plugin-css-injected-by-js";
export default defineConfig({ define: { "process.env.NODE_ENV": JSON.stringify("production") }, plugins: [vue(), cssInjectedByJsPlugin()], build: { lib: { entry: resolve(__dirname, "ui/index.js"), name: "UISelectorSwitchLib", formats: ["iife"], fileName: () => "ui-selector-switch.umd.js" }, outDir: "./resources", emptyOutDir: true } });