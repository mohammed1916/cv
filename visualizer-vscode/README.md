# Visualizer for VS Code

A separate, local VS Code extension that reuses the sibling `visualizer` application's React visualizers, shared `component_v2` components, JavaScript runtime, Python tracer, and scene renderers. Execution is local and needs no dev server or source checkout. Version 0.2 requires browser sign-in and online backend entitlement verification; Firebase service credentials are never bundled.

## Build and run

From this folder, with the sibling `../visualizer` dependencies already installed:

```sh
npm run build
npm test
```

Open **this folder** in VS Code and press F5 using `Run Visualizer Extension`. In the new window run **Visualizer: Open Visualizers** from the command palette. Alternatively, install the generated `.vsix` with **Extensions: Install from VSIX…**.

To produce the installable package:

```sh
npm run package
```

The package command uses `@vscode/vsce` through npx (downloaded build tooling, not a runtime requirement). No publication is performed. Generated problem imports and bundled assets stay ignored. `dist/build-report.json` records source problems found during the build.

## Local playground

Choose **Code playground** → **New example in editor**, edit the unsaved JavaScript document, then click **Run active editor**. JavaScript runs in a disposable local web worker using the existing `viz` API. Ordinary JavaScript is not automatically instrumented. Runs have a 2-second time limit and a 240-frame budget. Stop cancels a run; starting another replaces it.

For Python, choose **New Python example**. Under **Python input and visual bindings**, supply JSON arguments and an optional function/method entry name, then run the active editor. The existing tracer runs through your local Python interpreter, and the existing compiler/renderers turn the trace into scenes. The example's default input is `{"prices":[7,1,5,3,6,4]}`. Visual bindings can be changed without rerunning Python.

Set `visualizer.pythonPath` in user settings to an executable path, such as a virtual environment's Python. It defaults to `python3`; on Windows select your Python executable. Python starts with `-I` and a 10-second limit; it does not automatically install packages or add workspace directories to its import path. Async Python entries are not supported by the shared tracer. Native Python executes with your normal filesystem/network permissions and is **not a security sandbox**. Workspace Trust and an explicit Run action are required.

Run commands read the unsaved editor buffer. They do not save, replace, or silently execute AI-generated code. Opening a code proposal creates a separate unsaved document for review.

## Local AI, optional cloud providers

**Local Ollama is the default.** Install Ollama, download a local model once, and keep Ollama running. On this machine the initial check found `gemma4:e2b`. The extension lists installed models from the loopback service and excludes cloud-tagged/remote entries. It never pulls a model or falls back to a cloud provider automatically.

`visualizer.ollamaUrl` defaults to `http://127.0.0.1:11434`. Only loopback URLs are accepted; redirects are rejected. A selected model receives only your explicit question, the visible scene context, and editor text if you opt in. Local requests use a 24,000-byte input budget, a 32,768-token requested context, and a two-minute request timeout. Model loading may take time. Choose a smaller code selection if the context is too large.

The optional **VS Code model providers** choice uses `vscode.lm` and the models available through your installed providers. Those providers may be cloud-based and may require consent/sign-in. No provider keys enter the webview. VS Code manages provider authentication; no separate API proxy is required.

AI code context is opt-in in the panel. The **Ask AI About Active Code** command explicitly includes the current selection (or document). Code is capped at 32,000 characters, scene context at 16,000, and responses at 64,000. Oversized context produces an error rather than silent truncation. Code proposals are plain text until you open and run them yourself. Published LeetCode frames are supplied when the underlying visualizer exposes them; otherwise only catalogue metadata is available.

With SSH, WSL or a Dev Container, “local” means the **extension host**: configure Python and Ollama on that host. The webview remains the UI on your desktop. This initial package targets desktop VS Code, not vscode.dev.

## Catalogue and limitations

The build includes 4,073 lazy-loaded catalogue entries and keeps each original primary scene. Search by number, title or topic; the selector displays up to 200 matches at once. All source entries are included, but this is not a claim that every existing visualizer works.

Six existing source syntax errors (#462, #800, #801, #802, #803, #804) currently display an explicit unavailable message. They are recorded in the build report instead of blocking unrelated visualizers. Existing runtime problems elsewhere in the source application may also surface. No individual problem source was changed for this extension.

Browser narration uses the existing speech implementation when the VS Code webview provides it. Voice availability depends on the host. Website auth, payment, analytics, hosting and cloud-chat UI are not part of the extension shell. The webview CSP blocks external networking; AI requests and native Python execution go through the validated host bridge. The shared JavaScript compiler requires `unsafe-eval` in CSP for its worker; inline scripts are nonce-gated and source code is never interpolated into HTML.

## Validation

- `npm test`: protocol, host trust/queue behavior, proposal review, native CPython tracing/errors/timeouts, local Ollama protocol and URL restrictions.
- `npm run test:e2e`: built assets under the production CSP, sampled catalogue scenes, real JavaScript worker execution and timeout, playback, AI bridge and narrow layout. Set `PLAYWRIGHT_MODULE` to a Playwright installation if it is not locally installed.
- `tests/extension-host.cjs`: actual VS Code extension-host activation, commands, native editor and webview handshake. Launch VS Code with `--extensionDevelopmentPath` and `--extensionTestsPath` pointing here; use an isolated user-data directory. If the shell sets `ELECTRON_RUN_AS_NODE`, unset it for the Electron executable.

No screenshots, marketplace publication, or automatic installation into the user's VS Code profile are performed.

Architecture references: [VS Code webviews](https://code.visualstudio.com/api/extension-guides/webview), [VS Code language model API](https://code.visualstudio.com/api/extension-guides/ai/language-model), [Ollama local API](https://github.com/ollama/ollama/blob/main/docs/api.md).

## Required sign-in and plan access (0.2)

All visualizers require a signed-in Google account. Use **Visualizer: Sign In**, then enter the code from the extension in the browser approval page. The refresh credential is stored in VS Code SecretStorage, never in webview state or settings. Sign out clears it and unloads protected views.

The server uses the website policy: regular accounts get the first 15 NeetCode problems; verified education accounts get Basics/Easy/selected Medium problems; active paid, trial or complimentary Pro accounts get all problems and the playground. Billing cycles change subscription duration, not problem sets. Local AI also requires sign-in; including editor code requires playground access. There is no local plan toggle or development bypass.

Authorization is refreshed at startup, every minute while open, and before host actions. Leases last at most five minutes and never outlive the Pro entitlement. Verification errors fail closed. Local runtime execution still needs no hosted compute; account verification requires internet access.

Deployment prerequisite: deploy the four new desktop Firebase callables and the website browser-approval page from the sibling app. Until then sign-in intentionally fails closed. See that app's `docs/vscode-access-deployment.md`. Payment changes are made on the website; refresh access after checkout.

Bundled JavaScript remains inspectable like other desktop extension code. These checks enforce normal application access and host actions; they are not tamper-proof DRM or server-side content secrecy.
