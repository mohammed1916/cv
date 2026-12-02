import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { accessCall } from './firebase';
import { GoogleSignIn } from './AccessUI';
import './DesktopSignIn.css';

// The VS Code approval request id from the URL, or null when this page is not an approval request.
export function desktopRequestId() {
  const id = new URLSearchParams(window.location.search).get('desktopSignIn');
  return /^[a-f0-9]{64}$/.test(id || '') ? id : null;
}

// Native modal dialog, so it sits in the browser's top layer above every other dialog.
// A plain fixed overlay with a high z-index cannot beat an open showModal() dialog.
export default function DesktopSignIn({ access }) {
  const id = desktopRequestId();
  const ref = useRef(null);
  const [code, setCode] = useState('');
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const dialog = ref.current;
    if (!id || !dialog) return undefined;
    if (!dialog.open) dialog.showModal();
    return () => { if (dialog.open) dialog.close(); };
  }, [id]);

  if (!id) return null;

  const codeValid = /^[A-F0-9]{8}$/.test(code);

  async function approve(event) {
    event.preventDefault();
    setBusy(true);
    setError('');
    try {
      await accessCall('desktopApproveSignIn', { id, code: code.trim().toUpperCase() });
      setDone(true);
    } catch (err) {
      setError(err.message || 'Could not approve sign-in.');
    } finally {
      setBusy(false);
    }
  }

  function close() {
    const url = new URL(window.location.href);
    url.searchParams.delete('desktopSignIn');
    window.location.assign(url.href);
  }

  return createPortal(
    <dialog
      ref={ref}
      className="desktop-signin"
      aria-labelledby="desktop-signin-title"
      onCancel={(event) => { event.preventDefault(); close(); }}
    >
      <div className="desktop-signin-body">
        <p className="desktop-signin-eyebrow">VS Code sign-in</p>
        <h1 id="desktop-signin-title">Sign in to Visualizer for VS Code</h1>

        {done ? (
          <p role="status" className="desktop-signin-done">
            Approved. Return to VS Code to finish signing in. You can close this page.
          </p>
        ) : (
          <>
            <p>Approve only if you started this sign-in in your own VS Code window. Do not approve a request someone else sent you.</p>
            <ol className="desktop-signin-steps">
              <li>Find the eight-character code in VS Code.</li>
              <li>Enter it below and approve.</li>
            </ol>

            {!access.user ? (
              <GoogleSignIn access={access} />
            ) : (
              <form onSubmit={approve}>
                <p className="desktop-signin-account">Signed in as <strong>{access.user.email}</strong></p>
                <label>
                  Code from VS Code
                  <input
                    className="desktop-signin-code"
                    autoComplete="off"
                    autoCapitalize="characters"
                    spellCheck={false}
                    maxLength={8}
                    value={code}
                    onChange={(event) => setCode(event.target.value.toUpperCase())}
                    placeholder="ABCD1234"
                  />
                </label>
                <div className="desktop-signin-actions">
                  <button type="button" className="desktop-signin-secondary" onClick={close}>Cancel</button>
                  <button type="submit" className="desktop-signin-primary" disabled={busy || !codeValid}>
                    {busy ? 'Approving…' : 'Approve sign-in'}
                  </button>
                </div>
              </form>
            )}
            {(error || access.error) && <p role="alert" className="desktop-signin-error">{error || access.error}</p>}
          </>
        )}

        {done && (
          <div className="desktop-signin-actions">
            <button type="button" className="desktop-signin-primary" onClick={close}>Close</button>
          </div>
        )}
      </div>
    </dialog>,
    document.body,
  );
}
