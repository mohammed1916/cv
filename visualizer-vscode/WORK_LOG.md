# Extension work log

## 2026-12-01

- Created a sibling `visualizer-vscode` project. Website source remains the source of truth; build-time imports reuse visualizers and playground components.
- Bundled all 4,073 catalogue entries. Build-time syntax diagnostics isolate six unavailable entries without rewriting their sources. Runtime validation is a sample, not all 4,073 routes.
- Implemented native editor → validated host bridge → webview worker flow, local state persistence, settings, search, playback, cancellation and explicit proposal review.
- Added native local Python using the existing Python tracer and visualization compiler. No Pyodide CDN or browser runtime download is required. Native execution uses normal user permissions; explicit Run and Workspace Trust are required.
- Added local Ollama as default AI. Loopback-only endpoint, installed model picker, cloud-tag filtering, bounded context/output, timeout/cancellation; no model downloads or cloud fallback. Optional VS Code LM integration delegates provider authentication to VS Code.
- Real VS Code extension-host launch passed activation, command registration, untitled editor creation and webview handshake. Protocol/host/native runtime tests and production-CSP browser tests are recorded below after final packaging.

Remaining: comprehensive catalogue acceptance, existing six syntax errors and other inherited runtime defects, richer source-line navigation/diagnostics, native language runtimes beyond Python, and full offline accessibility/narration coverage. Website-only controls inside reused scenes may need additional host adapters; the extension shell does not advertise those as integrated.

Final checks:

- Production bundle succeeded: 4,073 entries, six explicit syntax diagnostics. Build output has roughly 45 MB of file content (filesystem allocation can be larger on this external drive).
- 12 unit/integration tests passed, including actual CPython tracing, timeout and missing-interpreter handling, host trust gates, bounded messages, local AI protocol and proposal handling.
- Production-CSP browser test passed: #53, #61, #84, #1606, #1610, #1618; local JavaScript worker, frame seeking, replacement run, hard timeout, actual native Python trace compilation/rendering, AI review bridge and narrow layout. These checks do not validate every catalogue route.
- Actual isolated VS Code extension host passed: activation, registered commands, native unsaved editor, webview handshake/run delivery, and native Python producing trace frames.
- Local Ollama service discovery found `gemma4:e2b`; a minimal local inference request returned `OK`. The cloud-tagged installed model was excluded. No user source was sent in that smoke test. Optional VS Code cloud-model inference was not exercised.
- No screenshots, individual problem edits, marketplace publication, automatic model downloads, or installation into the user's existing VS Code profile.

## 2026-12-02 — sign-in and pricing entitlements (0.2.0)

- Added browser-approved Google sign-in using expiring device requests and a host-only verifier. Refresh credentials use VS Code SecretStorage; no ID/refresh tokens enter webview messages.
- Reused server account expiry, trial and complimentary logic. Regular/education free lists match website policy tests. Pro includes all problems and playground. All use requires sign-in.
- Added host action guards, problem authorization, sign-out cancellation, minute refresh and five-minute maximum server leases. Verification errors fail closed. Billing remains on the website.
- Added website approval UI and four Firebase callables in the sibling app. Source catalogue metadata is generated from the actual route catalogue, not inferred tags.
- Validation: extension auth/host/native tests pass; browser E2E covers signed-out denial, authorized catalogue views, runtime playback, Pro downgrade and sign-out. Backend device-flow and billing policy tests pass. Exact final totals are recorded in the handoff.
- Not deployed: live Google approval/custom-token exchange, IAM signing permission and real paid-account acceptance require deploying the backend and website changes. No production billing or auth configuration was changed. Deployment checklist: `../visualizer/docs/vscode-access-deployment.md`.
- Use the new 0.2 package. The previously built 0.1 artifact predates mandatory sign-in. Bundled source is inspectable; access gates are not DRM.
