import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import process from "node:process";
import fs from "node:fs";
import path from "node:path";

function chatApiPlugin(env) {
  return {
    name: "chat-api",
    configureServer(server) {
      server.middlewares.use("/api/chat", async (req, res) => {
        if (req.method !== "POST") {
          res.statusCode = 405;
          res.end();
          return;
        }
        let raw = "";
        req.on("data", (chunk) => {
          raw += chunk;
        });
        req.on("end", async () => {
          try {
            const {
              provider = "ollama-local",
              model,
              messages = [],
              ollamaApiKey,
              geminiApiKey,
            } = JSON.parse(raw || "{}");
            // Browser-session BYOK values take precedence. They are used only
            // for this request and are never written to disk or logs.
            const googleApiKey = geminiApiKey || env.GEMINI_API_KEY;
            const endpoint =
              provider === "gemini"
                ? `https://generativelanguage.googleapis.com/v1beta/models/${model || env.GEMINI_MODEL || "gemini-2.5-flash"}:streamGenerateContent?alt=sse&key=${googleApiKey || ""}`
                : provider === "ollama-cloud"
                  ? `${env.OLLAMA_CLOUD_URL || "https://ollama.com"}/api/chat`
                  : `${env.OLLAMA_LOCAL_URL || "http://localhost:11434"}/api/chat`;
            if (provider === "gemini" && !googleApiKey)
              throw new Error("GEMINI_API_KEY is not configured");
            const payload =
              provider === "gemini"
                ? {
                    contents: messages
                      .filter((m) => m.role !== "system")
                      .map((m) => ({
                        role: m.role === "assistant" ? "model" : "user",
                        parts: [{ text: m.text || "" }],
                      })),
                    systemInstruction: {
                      parts: [
                        {
                          text:
                            messages.find((m) => m.role === "system")?.text ||
                            "",
                        },
                      ],
                    },
                  }
                : {
                    model: model || env.OLLAMA_MODEL || "gemma2:2b",
                    messages: messages.map((m) => ({
                      role: m.role,
                      content: m.text || "",
                    })),
                    stream: true,
                  };
            const cloudApiKey =
              ollamaApiKey || env.OLLAMA_API_KEY || env.OLLAMA_CLOUD_API_KEY;
            if (provider === "ollama-cloud" && !cloudApiKey)
              throw new Error("OLLAMA_API_KEY is not configured");
            const upstream = await fetch(endpoint, {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                ...(provider === "ollama-cloud"
                  ? { Authorization: `Bearer ${cloudApiKey}` }
                  : {}),
              },
              body: JSON.stringify(payload),
            });
            if (!upstream.ok) throw new Error(await upstream.text());
            res.setHeader(
              "Content-Type",
              upstream.headers.get("content-type") || "application/x-ndjson",
            );
            for await (const chunk of upstream.body) res.write(chunk);
            res.end();
          } catch (error) {
            res.statusCode = 500;
            res.end(JSON.stringify({ error: error.message }));
          }
        });
      });
    },
  };
}

function bundleReportPlugin() {
  return {
    name: "bundle-module-report",
    writeBundle(options, bundle) {
      const chunks = Object.values(bundle).filter(item => item.type === "chunk");
      const reportDir = path.join(options.dir, ".vite");
      fs.mkdirSync(reportDir, { recursive: true });
      fs.writeFileSync(path.join(reportDir, "bundle-report.json"),
        JSON.stringify(Object.fromEntries(chunks.map(chunk => [chunk.fileName, {
          modules: Object.fromEntries(Object.entries(chunk.modules).map(([id, info]) => [
            id.replaceAll("\\", "/").replace(process.cwd().replaceAll("\\", "/") + "/", ""),
            info.renderedLength,
          ])),
        }]))),
      );
    },
  };
}

// The repo lives on an exFAT volume, where macOS adds `._name` AppleDouble sidecars next to
// files. Vite's own public-dir copy fails on them (system error -70), so copy public/
// ourselves and skip those sidecars and .DS_Store.
function publicCopyPlugin() {
  let outDir = "dist";
  const skip = name => name.startsWith("._") || name === ".DS_Store";
  const copy = (from, to) => {
    fs.mkdirSync(to, { recursive: true });
    for (const entry of fs.readdirSync(from, { withFileTypes: true })) {
      if (skip(entry.name)) continue;
      const source = path.join(from, entry.name), target = path.join(to, entry.name);
      if (entry.isDirectory()) copy(source, target);
      else if (entry.isFile()) fs.copyFileSync(source, target);
    }
  };
  return {
    name: "public-copy-skip-appledouble",
    apply: "build",
    configResolved(config) { outDir = path.resolve(config.root, config.build.outDir); },
    writeBundle() { if (fs.existsSync("public")) copy(path.resolve("public"), outDir); },
  };
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  // Vite does not automatically expose `.env` values to code running inside
  // its config callback. Load them here so the server-only chat proxy can use
  // OLLAMA_API_KEY without ever shipping it to the browser bundle.
  const env = loadEnv(mode, process.cwd(), "");

  return {
    plugins: [react(), chatApiPlugin(env), ...(process.env.BUNDLE_REPORT ? [bundleReportPlugin()] : []), publicCopyPlugin()],
    optimizeDeps: {
      // Scan only the app entry. The default `**/*.html` glob walks dist/ and
      // public/, which can stall the first dev load for minutes.
      entries: ["index.html"],
      include: ["@monaco-editor/react", "monaco-editor"],
      exclude: ["pyodide"],
    },
    server: {
      // Pin the dev server and HMR client to IPv4. On this machine Vite was
      // listening only on ::1 while the browser resolved localhost to 127.0.0.1,
      // so the page loaded through a fallback but its HMR WebSocket could not.
      host: "127.0.0.1",
      port: 3010,
      strictPort: true,
      // Pre-transforming every module reachable through the problem glob opens thousands of files at once,
      // which exhausts Windows handles (EMFILE). Modules compile on request instead.
      preTransformRequests: false,
      // The watcher opens a handle per file. These folders hold tens of thousands of generated or
      // reference files and are not imported by the app, so watching them exhausts Windows handles (EMFILE).
      watch: {
        ignored: [
          "**/solution/**",
          "**/local-reference/**",
          "**/public/prerequisites/**",
          "**/dist/**",
          "**/functions/**",
          "**/docs/**",
          "**/ml/**",
          "**/tests/**",
          "**/scratchpad/**",
        ],
      },
      hmr: {
        host: "127.0.0.1",
        protocol: "ws",
      },
    },
    build: {
      // public/ is copied by publicCopyPlugin (skips exFAT `._*` sidecars).
      copyPublicDir: false,
      manifest: true,
      rolldownOptions: {
        output: {
          codeSplitting: {
            // Keep shared UI dependencies cacheable without combining the
            // dynamically loaded problem visualizers into one vendor bundle.
            groups: [
              {
                name: "problem-routes",
                test: /src[\\/]data[\\/]problemRoutes\.js$/,
                priority: 0,
                maxSize: 350000,
              },
              {
                name: "problem-catalog",
                priority: 20,
                test: /src[\\/]problems[\\/][^\\/]+[\\/]meta\.js$/,
                maxSize: 180000,
              },
              // Generated per-problem metadata: one cacheable chunk, not copied into each page chunk.
              {
                name: "generated-data",
                test: /src[\\/]generated[\\/]/,
                priority: 30,
              },
              // Firestore is needed only for progress and account data, so it loads apart from the auth core.
              {
                name: "firestore-vendor",
                test: /node_modules[\\/]@firebase[\\/](firestore|firestore-lite)[\\/]/,
                priority: 25,
              },
              {
                name: "firebase-vendor",
                test: /node_modules[\\/](@firebase|firebase)[\\/]/,
              },
              {
                name: "react-vendor",
                priority: 20,
                test: /node_modules[\\/](react|react-dom|scheduler)[\\/]/,
              },
              {
                name: "motion-vendor",
                test: /node_modules[\\/](framer-motion|motion-dom|motion-utils)[\\/]/,
              },
              { name: "katex-vendor", test: /node_modules[\\/]katex[\\/]/ },
              {
                name: "markdown-vendor",
                test: /node_modules[\\/](react-markdown|remark-[^\\/]+|rehype-[^\\/]+|micromark[^\\/]*|mdast-util-[^\\/]+|hast-util-[^\\/]+|unist-util-[^\\/]+|unified|vfile[^\\/]*)[\\/]/,
              },
            ],
          },
        },
        // Rolldown check: purely informational build-time breakdown. The build is
        // fast (~3s), so silence this advisory while keeping all correctness checks on.
        checks: {
          pluginTimings: false,
        },
      },
    },
  };
});
