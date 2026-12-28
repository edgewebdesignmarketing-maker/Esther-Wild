import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { viteSingleFile } from "vite-plugin-singlefile";

// Everything is inlined so the demo is one HTML file that opens anywhere.
export default defineConfig({ plugins: [react(), tailwindcss(), viteSingleFile()] });
