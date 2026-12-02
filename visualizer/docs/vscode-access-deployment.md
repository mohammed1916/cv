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
