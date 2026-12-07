import { defineConfig, type Plugin } from "vite";
import fs from "node:fs";
import path from "node:path";
import react from "@vitejs/plugin-react";

function githubPagesSpaPlugin(): Plugin {
  let resolvedBase = "/";
  let outDir = "dist";

  return {
    name: "github-pages-spa-404",
    configResolved(config) {
      resolvedBase = config.base.endsWith("/") ? config.base : `${config.base}/`;
      outDir = config.build.outDir;
    },
    closeBundle() {
      const targetPath = path.resolve(__dirname, outDir, "404.html");
      const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>Redirecting — BAHR-AI</title>
    <script>
      (function () {
        var base = ${JSON.stringify(resolvedBase)};
        var l = window.location;
        var full = l.pathname + l.search + l.hash;
        sessionStorage.setItem("bahr_ai_spa_redirect", full);
        l.replace(l.protocol + "//" + l.host + base);
      })();
    </script>
  </head>
  <body></body>
</html>
`;
      fs.mkdirSync(path.dirname(targetPath), { recursive: true });
      fs.writeFileSync(targetPath, html, "utf-8");
      fs.writeFileSync(path.resolve(__dirname, outDir, ".nojekyll"), "", "utf-8");
    },
  };
}

export default defineConfig({
  plugins: [react(), githubPagesSpaPlugin()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
