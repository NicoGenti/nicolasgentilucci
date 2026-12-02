import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import viteTsConfigPaths from "vite-tsconfig-paths";

// Static SPA build for GitHub Pages at /nicolasgentilucci/ — no SSR, no server entry.
// The client environment writes the deployable artifact straight to dist/; the ssr
// environment only runs the build-time SPA-shell prerender and stays out of dist/ (in a git/eslint-ignored build cache).
export default defineConfig({
  base: "/nicolasgentilucci/",
  environments: {
    client: { build: { outDir: "dist" } },
    ssr: { build: { outDir: ".output/spa-server" } },
  },
  plugins: [
    viteTsConfigPaths({ projects: ["./tsconfig.json"] }),
    tailwindcss(),
    tanstackStart({ spa: { enabled: true, prerender: { outputPath: "/index" } } }),
    viteReact(),
  ],
});
