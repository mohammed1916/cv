# Local Studio integration

The first working platform slice is at `/studio/index.html`, linked from Help →
Local visualization studio. It uses pinned, dependency-free
`@visualizer/local-studio` source. It imports no Firebase, analytics, catalogue
visualizers or AI provider clients. Existing website access checks are unchanged;
no premium catalogue content was copied into this preview.

Package source: `packages/studio` in the extension checkout, commit `09513cb`,
SDK/package 0.1.0. The inspectable tarball is committed in `vendor/`, with integrity
in `package-lock.json`. Source and installed asset hashes were compared locally.
`scripts/prepare-studio.mjs` copies five allowlisted assets to ignored
`public/studio/` through npm dev/build lifecycles. No sibling checkout, absolute
runtime path or published registry package is required.

```powershell
npm ci
npm run dev
# http://127.0.0.1:3010/studio/index.html
npm run build
npm run preview -- --host 127.0.0.1 --port 3021
```

The browser computes Word Break's six variants and Bulb Switcher locally,
validates authored scenes, replays imported Python evidence and saves/exports
projects. It makes no AI calls. Pasted source is not uploaded or automatically
saved. Trusted Python execution is available in the native extension/CLI after
explicit authorization; this static page cannot start an OS interpreter.

An already loaded browser Studio works offline. Hosted cold loads need network;
no offline service-worker support is claimed. Native/CLI Studio uses bundled
assets. Coding agents may contact their own providers, and explicitly authorized
Python code has the user's OS permissions. No new recurring company inference
cost or hosted execution service is introduced.

The React `AlgorithmWorkspace`, playback systems and prerequisite map remain
intact. Their frame/provider contracts differ from the portable event runtime.
They were inspected before choosing this package boundary. Full prerequisite
graph/account-progress integration and benchmarks 3–12 remain pending. Studio
checkboxes are self-reported local learning checks, not verified mastery.

Validation: access 51 passing, Python playground 36, WebMCP 6, visual stories 395;
initial problem-playground baseline 5. Full Vite production build passed with
existing large-chunk warnings. Extension runtime, real Chromium, MCP stdio and
native VS Code host checks are recorded in its `docs/studio-implementation.md`.
`tests/studio-website.cjs ../visualizer` there checks actual production Studio
assets, external requests, geometry/overflow and offline interaction. Screenshots
and raw logs are in its ignored `artifacts/studio/` directory.

Read the package README after `npm ci` for SDK/API and security details. The one
canonical agent skill is `packages/studio/agent/SKILL.md` in the extension source.
The browser preview does not execute imported project scripts. Local Python is
explicitly unsandboxed, with time/event/output limits and cancellation.

Website dependency audit reports 31 vulnerabilities in its dependency tree. The
new runtime has no transitive dependencies; no unrelated upgrade was attempted.
No deployment, production configuration, sign-in, subscription policy or billing
configuration was changed.

Repository housekeeping: `git submodule status` reports a missing mapping for the
existing `codeplayground-webmcp` gitlink in the parent repository. This unrelated
metadata issue was observed and left unchanged.
