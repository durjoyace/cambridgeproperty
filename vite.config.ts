import sharp from "sharp";
import { caseStudies } from "./src/content/properties.json";
import { blogPosts } from "./src/content/insights.json";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { imagetools } from "vite-imagetools";

// https://vitejs.dev/config/
// Record the dimensions of CMS uploads without modifying the originals.
async function socialSizes() {
  const images = new Set(["/og-image.png", ...[...caseStudies, ...blogPosts].map(item => item.image).filter(Boolean)]);
  return Object.fromEntries(await Promise.all([...images].map(async image => {
    if (image !== "/og-image.png" && !/^\/uploads\/[\w .-]+$/.test(image)) throw new Error("Invalid social image path");
    const { width, height } = await sharp(path.join(import.meta.dirname, "public", image)).metadata();
    return [image, [width, height]];
  })));
}

export default defineConfig(async () => ({
  define: { __SOCIAL_SIZES__: JSON.stringify(await socialSizes()) },
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  plugins: [
    react(),
    imagetools(),
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "./src"),
    },
  },
  ssr: { noExternal: ["react-helmet-async"] },
}));
