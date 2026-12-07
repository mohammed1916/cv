// Who may call the account functions: a Google sign-in on the website, or a VS Code session that the
// desktop device flow issued for a Google account (desktopAccess.js mints those custom tokens with the
// `desktop` claim; only this backend's service account can set it). Approving a new device stays
// Google-only (desktopAccess.js), so a desktop session can't approve further devices.
export function signedInAccount(token) {
  const provider = token?.firebase?.sign_in_provider;
  return provider === 'google.com' || (provider === 'custom' && token?.desktop === true);
}
