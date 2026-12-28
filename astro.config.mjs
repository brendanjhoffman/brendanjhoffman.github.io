import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://www.brendanjhoffman.com",
  // The previous Create React App site also built to ./build, so a host
  // configured for that folder keeps working.
  outDir: "./build",
});
