# Competitive Programming Visualizer

An interactive React visualizer for algorithms and data structures. The isolated **Visualizer Playground** accepts ordinary Python or `viz` JavaScript, runs it in a bounded worker, and turns runtime state into a navigable visual timeline.

Development documentation lives in [docs](docs/README.md). Historical plans and
completion reports are in [docs/archive](docs/archive/). Firebase Hosting publishes
only `dist`; these documents are not hosted.

## WebMCP agent collaboration

The Playground exposes six native [WebMCP](https://webmachinelearning.github.io/webmcp/) tools through `document.modelContext.registerTool(...)`. A browser agent can understand and operate the live application through structured actions instead of guessing at buttons or editor coordinates:

| Tool                           | What the person and agent can do together                                                        |
| ------------------------------ | ------------------------------------------------------------------------------------------------ |
| `visualizer_get_workspace`     | Inspect run state, discovered variables, mappings, and bounded source/input chunks.              |
| `visualizer_run`               | Run only the code and inputs the person has accepted in the isolated worker.                     |
| `visualizer_get_frame`         | Read the current operation and a compact semantic snapshot of visible structures.                |
| `visualizer_control_playback`  | Play, pause, step, rewind, jump to a frame, or change timeline speed.                            |
| `visualizer_configure_visuals` | Map traced variables to arrays, grids, graphs, trees, scalars, and pointer highlights.           |
| `visualizer_propose_python`    | Stage complete code/input changes as a red/green diff; nothing changes until the person accepts. |

This creates a review-gated workflow: the agent can diagnose and propose, while the person keeps control over code and inputs. Read-only results containing user code or runtime values are marked as untrusted content, outputs are bounded, tool inputs use strict JSON Schemas, and registrations are removed automatically when the Playground unmounts.

Open the deployed app at `/#playground`. WebMCP works in ChatGPT's supported in-app browser or in a compatible Chrome build with WebMCP testing enabled. In other browsers, the ordinary human interface continues to work and the header reports that the WebMCP preview is unavailable.

### Local development

```bash
npm install
npm run dev
```

Then open `http://127.0.0.1:3010/#playground`.

### Verification

```bash
npm run test:webmcp
npm run test:playground-python
npx eslint src/playground/RuntimePlayground.jsx src/playground/AIFixReview.jsx src/playground/webmcp/playgroundWebMCP.js src/playground/webmcp/playgroundWebMCP.test.mjs
```

The WebMCP unit tests verify tool metadata, dispatch, cancellation, abort-controlled registration, bounded scene summaries, and semantic no-op rejection. Native discovery and invocation should also be exercised in ChatGPT's in-app browser or a WebMCP-enabled Chrome before deployment.

## Vite development notes

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## DP-table problems (2D grid/table visualizers)

Problems whose visualizer renders a 2D `dp[i][j]`-style table (rows/cols = string prefixes, substring bounds, or grid positions). Two already have "comparison ray" highlighting showing which prior cell(s) feed the current cell (`above-arrow`/`left-arrow`/`curr-arrow`); the rest do not yet.

Rollout order below is by Problem ID ascending — this is the traversal order for adding comparison-ray visualization to the remaining problems, one at a time with approval before moving to the next. Status column tracks progress; update it as each is completed.

| Order | Problem                                        | Visualizer file                                          | Table meaning                                                      | Ray status                                                                                                           |
| ----- | ---------------------------------------------- | -------------------------------------------------------- | ------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------- |
| 1     | Problem5 – Longest Palindromic Substring       | `Problem5/PalindromeVisualizer.jsx`                      | rows/cols = substring start/end indices; dp[i][j] = is-palindrome  | **Done** (ray from dp[i+1][j-1] to dp[i][j], green/red by result; ∅=T badge for length-2 steps)                      |
| 2     | Problem10 – Regular Expression Matching        | `Problem10/RegularExpressionMatchingVisualizer.jsx`      | rows = text index, cols = pattern index; dp[i][j] = match bool     | **Done** (diagonal ray for char/dot; simultaneous zero-occurrence + multi-occurrence rays for `*`, color by outcome) |
| 3     | Problem44 – Wildcard Matching                  | `Problem44/WildcardMatchingVisualizer.jsx`               | rows = string index, cols = pattern index; dp[i][j] = match bool   | Missing                                                                                                              |
| 4     | Problem62 – Unique Paths                       | `Problem62/UniquePathsVisualizer.jsx`                    | rows/cols = grid position; dp[r][c] = path count                   | **Done** (above/left/curr arrows)                                                                                    |
| 5     | Problem63 – Unique Paths II                    | `Problem63/UniquePathsIIVisualizer.jsx`                  | same as above, with obstacles                                      | Missing                                                                                                              |
| 6     | Problem64 – Minimum Path Sum                   | `Problem64/MinimumPathSumVisualizer.jsx`                 | rows/cols = grid position; dp[r][c] = min path sum                 | **Done** (above/left/curr arrows)                                                                                    |
| 7     | Problem72 – Edit Distance                      | `Problem72/EditDistanceVisualizer.jsx`                   | rows = word1 prefix i, cols = word2 prefix j; dp[i][j] = min edits | Missing                                                                                                              |
| 8     | Problem87 – Scramble String                    | `Problem87/ScrambleStringVisualizer.jsx`                 | 3D memo (i, j, len)                                                | Missing                                                                                                              |
| 9     | Problem97 – Interleaving String                | `Problem97/InterleavingStringVisualizer.jsx`             | rows/cols = prefixes of s1/s2; dp[i][j] = can-interleave bool      | Missing                                                                                                              |
| 10    | Problem115 – Distinct Subsequences             | `Problem115/DistinctSubsequencesVisualizer.jsx`          | rows = t index, cols = s index; dp[i][j] = count                   | Missing                                                                                                              |
| 11    | Problem120 – Triangle                          | `Problem120/TriangleVisualizer.jsx`                      | triangular DP; row = level, col = position                         | Missing                                                                                                              |
| 12    | Problem132 – Palindrome Partitioning II        | `Problem132/PalindromePartitioningIIVisualizer.jsx`      | 2D palindrome-check table + 1D cut-count array                     | Missing                                                                                                              |
| 13    | Problem139 – Word Break                        | `Problem139/WordBreakVisualizer.jsx`                     | 1D table (string position → breakable bool)                        | Missing                                                                                                              |
| 14    | Problem140 – Word Break II                     | `Problem140/WordBreakIIVisualizer.jsx`                   | 1D memo (position → list of sentences)                             | Missing                                                                                                              |
| 15    | Problem174 – Dungeon Game                      | `Problem174/DungeonGameVisualizer.jsx`                   | rows/cols = grid position; dp[r][c] = min health needed            | Missing                                                                                                              |
| 16    | Problem221 – Maximal Square                    | `Problem221/MaximalSquareVisualizer.jsx`                 | rows/cols = matrix position; dp[i][j] = largest square side        | Missing                                                                                                              |
| 17    | Problem312 – Burst Balloons                    | `Problem312/BurstBalloonsVisualizer.jsx`                 | rows/cols = interval bounds (left, right); dp[i][j] = max coins    | Missing                                                                                                              |
| 18    | Problem322 – Coin Change                       | `Problem322/CoinChangeVisualizer.jsx`                    | 1D table (amount → min coins)                                      | Missing                                                                                                              |
| 19    | Problem329 – Longest Increasing Path in Matrix | `Problem329/LongestIncreasingPathVisualizer.jsx`         | rows/cols = matrix position; dp = longest path from cell           | Missing                                                                                                              |
| 20    | Problem516 – Longest Palindromic Subsequence   | `Problem516/LongestPalindromicSubsequenceVisualizer.jsx` | rows/cols = substring start/end indices; dp[i][j] = LPS length     | Missing                                                                                                              |
| 21    | Problem568 – Palindrome Subsequence variant    | `Problem568/PalindromeSubsequenceVisualizer.jsx`         | rows/cols = substring bounds                                       | Missing                                                                                                              |
| 22    | Problem583 – Delete Operation for Two Strings  | `Problem583/DeleteOperationVisualizer.jsx`               | rows/cols = prefixes of word1/word2                                | Missing                                                                                                              |
| 23    | Problem1143 – Longest Common Subsequence       | `Problem1143/LCSVisualizer.jsx`                          | rows/cols = prefixes of the two strings; dp[i][j] = LCS length     | Missing (step data already tracks dp[i-1][j-1]/dp[i-1][j]/dp[i][j-1])                                                |

**Shared modules for the comparison ray**: `src/hooks/useGridRayOverlay.js` (grid + cell-center measurement via `data-cell="row-col"` attributes, real DOM `getBoundingClientRect()` — no cell-size math, so it's correct for any grid layout/gaps/headers) and `src/components/shared/GridRayOverlay.jsx` (SVG overlay rendering animated lines from a `rays` array of `{key, from, to, color, strokeWidth?}`). N-Queens (Problem51, attacker rays) and Problem5/Problem10 above all use these — extend the ray descriptor shape (not the hook/component signatures) for new needs unless a structurally new capability (curved paths, labels, arrowheads) is required.

Font note: only Problem51 (N-Queens) renders a Unicode chess glyph (♛) with a symbol-font stack; Problem52 (N-Queens II) renders no glyph and isn't affected. No other DP/table problem uses a risky glyph font.


### Secret version retention after Functions deployment

The Functions `postdeploy` hook runs `scripts/prune-old-secret-versions.py` using authenticated `gcloud` and Python 3. It is scoped to the existing named credentials in `teemavenue-e5fb6` and `teemtreat-visualizer`. After a successful deployment it preserves the newest enabled version and destroys older retained versions only when deployed Functions and serving/tagged Cloud Run revisions no longer reference them. Missing permissions, an ongoing deployment, unfamiliar secret volumes/jobs, aliases, or an older referenced version block cleanup rather than risk an outage. Deploy all credential consumers before retiring their old version. Do not rotate credentials concurrently with cleanup. New secret names must be reviewed and added to the script's allowlist.

This is a local Firebase CLI deployment hook, not a scheduled cloud policy; console rotations or deployments from another checkout do not run it. It needs gcloud metadata-read and secret-version-destroy permissions. Destroyed payloads cannot be recovered for rollback; redeploy older code with the retained credential if necessary. Disabled versions remain billable, while destroyed versions do not. Version metadata and audit history may remain visible. Normal application deployments should reuse current secrets instead of running `secrets:set` for unchanged values.

## Payments (Razorpay)

Pro is sold as three plans, priced in two currencies. Visitors in India see rupees by default; everyone else sees dollars. A USD/INR switch on the pricing screen lets anyone change it.

| Plan                | INR   | USD (matched at 92.96 INR per USD) |
| ------------------- | ----- | ---------------------------------- |
| Monthly (30 days)   | 199   | 2.14                               |
| Yearly (365 days)   | 1,499 | 16.13                              |
| Lifetime (one time) | 4,999 | 53.78                              |

Prices are defined in two places that must stay in step: `functions/policy.js` (charged by the server) and `src/access/policy.js` (displayed to the visitor). The USD figures are the rupee prices divided by the rate, so update both files together if the rate changes.

### Flow

1. **Checkout starts.** The client calls `createProOrder` with `plan` and `currency` (`INR` or `USD`). The function looks up the price on the server, ignoring any amount the client sends, and rejects unknown plans or currencies. It limits each user to one new checkout every 30 seconds and refuses to run while `config/billing.enabled` is not set.
2. **Razorpay order.** The function creates a Razorpay order in that currency and stores it in `orders/{orderId}` with the uid, plan, amount and currency.
3. **Payment.** The browser opens Razorpay Checkout with the order id and amount.
4. **Verification.** The browser calls `verifyProPayment` with the order, payment and signature. The function checks the HMAC signature, fetches the payment from Razorpay, and requires that it is captured, in the same currency as the order, for the same amount, and not refunded.
5. **Activation.** `accounts/{uid}.expiresAt` is extended by the plan length. Lifetime uses 36,500 days. A repeated callback or webhook does not extend the plan twice.
6. **Webhook.** `paymentWebhook` receives signed Razorpay events and applies the same activation and refund rules, so access is granted even if the browser never reports success.

### Refunds

`requestRefund` refunds a full payment made within 7 days. Razorpay confirms the refund through the webhook, which removes the access that was granted.

### Functions involved

- `createProOrder`: creates the order at the server price in the chosen currency.
- `verifyProPayment`: checks the signature and grants access after checkout.
- `paymentWebhook`: applies captured payments and refunds from Razorpay.
- `requestRefund`: refunds a recent purchase.
- `accountStatus`, `startProTrial`: report access and start the 3-day trial.

### Setup and limits

- Razorpay must have international payments enabled to accept USD. Rupee payments need only the normal account.
- Razorpay settles in INR, so dollar payments are converted by Razorpay, and the conversion and international fees apply. Check Razorpay's current rates before quoting prices.
- Each foreign inward payment needs an RBI purpose code. P0807 (off-site software exports) is the likely purpose code, but it is not yet confirmed; confirm it with a chartered accountant before relying on it.
- Secrets (`RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET`) are read from Firebase secrets, never from the client.
- Deploy the functions and hosting together. Otherwise the website can show dollar prices while the server still charges the old amounts.

## User feedback (Firestore `feedback` collection)

The feedback button (right edge of the app) lets signed-in Google users send
a rating, optional topic chips and an optional message. Submissions go through
the `submitFeedback` callable in `functions/index.js`, which writes one
document per submission to the Firestore `feedback` collection.

Each document has these fields:

| Field           | Type    | Meaning                                                                                    |
| --------------- | ------- | ------------------------------------------------------------------------------------------ |
| `uid`           | string  | Firebase Auth user id of the sender                                                        |
| `email`         | string  | Google account email, for follow-up contact                                                |
| `emailVerified` | boolean | Whether Google verified that email address                                                 |
| `name`          | string  | Google display name                                                                        |
| `rating`        | string  | One of `terrible`, `bad`, `okay`, `good`, `amazing`                                        |
| `categories`    | array   | Zero or more of `bug`, `ui`, `ux`, `pricing`, `loading`, `animation`, `support`, `payment` |
| `message`       | string  | Optional free text, up to 2000 characters                                                  |
| `page`          | string  | Where the user was: e.g. `Problem 1: Two Sum` or `Home page`                               |
| `createdAt`     | number  | Submission time, milliseconds since the Unix epoch                                         |

Access rules: `firestore.rules` denies all direct client reads and writes, so
only the Cloud Function (Admin SDK) writes these documents. To read them, use
the Firebase console or an Admin SDK script. Contact users by `email`, and
only when `emailVerified` is true if you need a verified address.


# Cloud functions logs

✔  firestore: released rules firestore.rules to cloud.firestore
i  functions: ensuring 209065055325-compute@developer.gserviceaccount.com access to secret GMAIL_APP_PASSWORD.
✔  secretmanager: Granted roles/secretmanager.secretAccessor on projects/teemtreat-visualizer/secrets/GMAIL_APP_PASSWORD to 209065055325-compute@developer.gserviceaccount.com
✔  functions: ensured 209065055325-compute@developer.gserviceaccount.com access to GMAIL_APP_PASSWORD.
i  functions: creating Node.js 22 (2nd Gen) function desktopAccountStatus(asia-south1)...
i  functions: creating Node.js 22 (2nd Gen) function desktopApproveSignIn(asia-south1)...
i  functions: creating Node.js 22 (2nd Gen) function desktopBeginSignIn(asia-south1)...
i  functions: creating Node.js 22 (2nd Gen) function desktopPollSignIn(asia-south1)...
i  functions: creating Node.js 22 (2nd Gen) function requestEduCode(asia-south1)...
i  functions: creating Node.js 22 (2nd Gen) function verifyEduCode(asia-south1)...
i  functions: updating Node.js 22 (2nd Gen) function accountStatus(asia-south1)...
i  functions: updating Node.js 22 (2nd Gen) function chatStream(asia-south1)...
i  functions: updating Node.js 22 (2nd Gen) function createProOrder(asia-south1)...
i  functions: updating Node.js 22 (2nd Gen) function paymentWebhook(asia-south1)...
i  functions: updating Node.js 22 (2nd Gen) function playgroundLease(asia-south1)...
i  functions: updating Node.js 22 (2nd Gen) function requestRefund(asia-south1)...
i  functions: updating Node.js 22 (2nd Gen) function setUpdatesSubscription(asia-south1)...
i  functions: updating Node.js 22 (2nd Gen) function startProTrial(asia-south1)...
i  functions: updating Node.js 22 (2nd Gen) function submitFeedback(asia-south1)...
i  functions: updating Node.js 22 (2nd Gen) function updatesSubscription(asia-south1)...
i  functions: updating Node.js 22 (2nd Gen) function verifyProPayment(asia-south1)...
✔  functions[desktopAccountStatus(asia-south1)] Successful create operation.


---

[plugin builtin:vite-reporter]
(!) Some chunks are larger than 500 kB after minification. Consider:
- Using dynamic import() to code-split the application
- Use build.rolldownOptions.output.codeSplitting to improve chunking: https://rolldown.rs/reference/OutputOptions.codeSplitting
- Adjust chunk size limit for this warning via build.chunkSizeWarningLimit.
✓ built in 50.64s
✔  hosting: Finished running predeploy script.
i  firestore: ensuring required API firestore.googleapis.com is enabled...
i  firestore: ensuring required API firestore.googleapis.com is enabled...
i  cloud.firestore: checking firestore.rules for compilation errors...
✔  cloud.firestore: rules file firestore.rules compiled successfully
i  functions: preparing codebase default for deployment
i  functions: ensuring required API cloudfunctions.googleapis.com is enabled...
i  functions: ensuring required API cloudbuild.googleapis.com is enabled...
i  artifactregistry: ensuring required API artifactregistry.googleapis.com is enabled...
⚠  functions: package.json indicates an outdated version of firebase-functions. Please upgrade using npm install --save firebase-functions@latest in your functions directory.
i  functions: Loading and analyzing source code for codebase default to determine what to deploy
Serving at port 8393

i  extensions: ensuring required API firebaseextensions.googleapis.com is enabled...
i  functions: preparing functions directory for uploading...
i  functions: packaged /Volumes/S/Development/a/competitive_programming_visualisations/visualizer/functions (85.4 KB) for uploading
i  functions: ensuring required API run.googleapis.com is enabled...
i  functions: ensuring required API eventarc.googleapis.com is enabled...
i  functions: ensuring required API pubsub.googleapis.com is enabled...
i  functions: ensuring required API storage.googleapis.com is enabled...
i  functions: generating the service identity for pubsub.googleapis.com...
i  functions: generating the service identity for eventarc.googleapis.com...
i  functions: ensuring required API secretmanager.googleapis.com is enabled...
i  firestore: latest version of firestore.rules already up to date, skipping upload...
i  firestore: deploying indexes...
i  hosting[teemtreat-visualizer]: beginning deploy...
i  hosting[teemtreat-visualizer]: found 9574 files in dist
✔  hosting[teemtreat-visualizer]: file upload complete
Enabling auth providers: Google sign-in...
✔  Auth providers enabled: Google sign-in
✔  firestore: released rules firestore.rules to cloud.firestore
i  functions: Skipping the deploy of unchanged functions.
✔  functions[accountStatus(asia-south1)] Skipped (No changes detected)
✔  functions[chatStream(asia-south1)] Skipped (No changes detected)
✔  functions[createProOrder(asia-south1)] Skipped (No changes detected)
✔  functions[desktopAccountStatus(asia-south1)] Skipped (No changes detected)
✔  functions[desktopApproveSignIn(asia-south1)] Skipped (No changes detected)
✔  functions[desktopBeginSignIn(asia-south1)] Skipped (No changes detected)
✔  functions[desktopPollSignIn(asia-south1)] Skipped (No changes detected)
✔  functions[paymentWebhook(asia-south1)] Skipped (No changes detected)
✔  functions[playgroundLease(asia-south1)] Skipped (No changes detected)
✔  functions[requestEduCode(asia-south1)] Skipped (No changes detected)
✔  functions[requestRefund(asia-south1)] Skipped (No changes detected)
✔  functions[setUpdatesSubscription(asia-south1)] Skipped (No changes detected)
✔  functions[startProTrial(asia-south1)] Skipped (No changes detected)
✔  functions[submitFeedback(asia-south1)] Skipped (No changes detected)
✔  functions[updatesSubscription(asia-south1)] Skipped (No changes detected)
✔  functions[verifyEduCode(asia-south1)] Skipped (No changes detected)
✔  functions[verifyProPayment(asia-south1)] Skipped (No changes detected)
i  hosting[teemtreat-visualizer]: finalizing version...
✔  hosting[teemtreat-visualizer]: version finalized
i  hosting[teemtreat-visualizer]: releasing new version...
✔  hosting[teemtreat-visualizer]: release complete
Running command: python3 "$PROJECT_DIR/scripts/prune-old-secret-versions.py" --project "$GCLOUD_PROJECT" --apply
RAZORPAY_KEY_ID: 0 older retained version(s); newest preserved.
RAZORPAY_KEY_SECRET: 0 older retained version(s); newest preserved.
RAZORPAY_WEBHOOK_SECRET: 0 older retained version(s); newest preserved.
Already latest-only. No changes required.
✔  functions: Finished running postdeploy script.

✔  Deploy complete!

Project Console: https://console.firebase.google.com/project/teemtreat-visualizer/overview
Hosting URL: https://teemtreat-visualizer.web.app


# VScode PLugin

# VS Code account access deployment

The extension's runtime remains local. Version 0.2 requires online Google sign-in and server-verified plan access. This code is prepared locally; it is not a live deployment.

## Components

- Website: `DesktopSignIn` handles `?desktopSignIn=<random request ID>` and explicitly asks the signed-in user to enter the eight-character code shown in VS Code. It does not automatically approve a link.
- Backend: `desktopBeginSignIn`, `desktopApproveSignIn`, `desktopPollSignIn`, `desktopAccountStatus` in the existing `asia-south1` Firebase project.
- Extension: host-owned verifier and Firebase custom-token exchange, refresh credential in VS Code SecretStorage, five-minute maximum entitlement leases, minute refresh, and checks before host actions. No credential is sent to the webview.
- Existing Google-only website guards remain unchanged. The separate desktop status endpoint requires a server-minted desktop claim, checks the current Firebase user, and reads the same account/trial/complimentary entitlement as the website.

## Deployment steps

1. Run `node scripts/build-desktop-access-catalog.mjs` and `node --test functions/desktopAccess.test.js functions/policy.test.js`.
2. Verify that the function runtime service account has the minimum IAM signing permission required by Firebase Admin `createCustomToken` (`iam.serviceAccounts.signBlob` on the signing service account), and that the website enables the existing access backend. Do not bundle a service-account key. Deploy only the four desktop functions through the existing Firebase deployment process. Configure Firestore TTL on `expireAt` for `desktopSignIns` and `desktopSignInLimits` to remove expired transient documents. Expiry is checked in code even without TTL cleanup.
3. Deploy the website approval component through the existing hosting process. Preserve unrelated source changes and resolve existing build blockers before shipping the full site. The extension's quarantine build is not a substitute for website validation.
4. Build/package `../visualizer-vscode` version 0.2.0. Install that version, not the old ungated 0.1 package.
5. Verify with real accounts: signed-out denial; regular free list; verified education list; active trial; paid account; expired account; downgrade; sign-out during a request; disabled account; payment followed by refresh. No real account credentials or payments are needed in automated tests.

Until the functions and website approval page are deployed, desktop sign-in fails closed. No local setting can grant Pro. Billing cycles use the existing backend expiration dates; the extension does not create payments, trials, or new pricing tiers.

## Security and limits

Sign-in requests expire in five minutes; the host polls using a secret verifier whose hash is stored by the server. Browser approval requires Google auth and the matching human-entered code. The token exchange consumes the request transactionally. A lost exchange response requires a new sign-in. Begin requests are throttled per hashed request IP and polls per request. Firestore client access stays denied by the existing blanket rules.

This gates normal extension use and privileged host actions. Bundled desktop JavaScript is inspectable and modifiable; this is not DRM or confidential server-delivered paid source. Stronger source secrecy would require changing the local bundling architecture.

Firebase protocol reference: https://firebase.google.com/docs/reference/rest/auth . Custom-token signing requirements: https://firebase.google.com/docs/auth/admin/create-custom-tokens .

## Local verification completed

- 41 backend tests passed, including existing billing/complimentary/refund tests and new desktop authorization tests.
- 16 extension tests passed for auth lifecycle, credentials, host guards, local runtimes and AI handling.
- Browser approval test passed: explicit Google sign-in action, no automatic approval, invalid-code rejection and approval.
- Packaged webview browser suite passed signed-out gating, authorized scenes, native trace rendering, plan downgrade and sign-out.
- Actual isolated VS Code host passed activation, auth command registration and signed-out webview handshake.
- Version 0.2.0 VSIX created and its auth/host/protocol contents compared against current sources. The previous 0.1 artifact should not be distributed.
- Production deployment, live Google account exchange, and real paid-account acceptance remain unperformed.
