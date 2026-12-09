import { trackEvent } from '../analytics/client';
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { accessCall, backendEnabled, checkoutEnabled } from './firebase';
import { PLANS, PRICES, BETA_FREE_ACCESS, CATALOG_COUNTS, NEETCODE_FREE_COUNT, planFor, formatPrice, defaultCurrency } from './policy';
import { VenomButton } from '../components/ui/venom-button';
import './access.css';
import './PlansToggle.css';
import { AnimatePresence, motion } from 'framer-motion';

// Arrow keys move between tabs in a tablist (Left/Right, Home/End), and the chosen tab gets focus.
function tabKeyNav(event, keys, current, choose) {
  const i = keys.indexOf(current);
  let next = null;
  if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = keys[(i + 1) % keys.length];
  else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = keys[(i - 1 + keys.length) % keys.length];
  else if (event.key === 'Home') next = keys[0];
  else if (event.key === 'End') next = keys[keys.length - 1];
  if (next == null) return;
  event.preventDefault();
  choose(next);
  const tabs = event.currentTarget.querySelectorAll('[role="tab"]');
  tabs[keys.indexOf(next)]?.focus();
}

// Amounts are stored in paise; the saving is 12 monthly payments minus one annual payment.
const CYCLES = {
  monthly: { period: 'per month', key: 'monthly' },
  annual: { period: 'per year', key: 'annual' },
  lifetime: { period: 'one time', key: 'lifetime' },
};

export function AccessDialog({ title, onClose, children, glass = false, compact = false }) {
  const ref = useRef(null);
  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  return createPortal(<dialog className={`access-dialog${glass ? " access-dialog-glass" : ""}${compact ? " access-dialog-compact" : ""}`} ref={ref} onCancel={onClose} aria-labelledby="access-title">
    <div className="access-dialog-head">
      <h2 id="access-title">{title}</h2>
      <button className="access-close" onClick={onClose} aria-label="Close">×</button>
    </div>
    <div className="access-dialog-body">{children}</div>
  </dialog>, document.body);
}

export function GoogleSignIn({ access }) {
  return <div className="access-signin">
    <button className="glass-signin-button" disabled={access.busy || !access.ready} onClick={access.login}>
      <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M21.6 12.2c0-.7-.1-1.4-.2-2.1H12v4h5.4a4.6 4.6 0 0 1-2 3v2.5h3.2c1.9-1.7 3-4.3 3-7.4ZM12 22c2.7 0 5-.9 6.6-2.4l-3.2-2.5c-.9.6-2 .9-3.4.9-2.6 0-4.8-1.7-5.6-4H3.1v2.6A10 10 0 0 0 12 22ZM6.4 14a6 6 0 0 1 0-4V7.4H3.1a10 10 0 0 0 0 9.2L6.4 14ZM12 6c1.5 0 2.8.5 3.8 1.5l2.8-2.8A9.5 9.5 0 0 0 12 2a10 10 0 0 0-8.9 5.4L6.4 10C7.2 7.7 9.4 6 12 6Z" /></svg>
      <span>{access.busy ? 'Signing in…' : !access.ready ? 'Checking sign-in…' : 'Continue with Google'}</span>
      <span aria-hidden="true">↗</span>
    </button>
  </div>;
}

export function BetaSignIn({ access, title }) {
  return <section className="beta-signin-card" aria-label="Sign in for free beta access">
    <span className="beta-signin-eyebrow">FREE BETA ACCESS</span>
    <h2>{title || 'Sign in. Explore everything.'}</h2>
    <p>Sign in to unlock every Pro problem for free during beta.</p>
    <GoogleSignIn access={access} />
    <small>Free during beta. No payment needed.</small>
    {access.error && <p role="alert">{access.error}</p>}
    <a href="/privacy.html">Privacy policy</a>
  </section>;
}

// Shown in place of a visualizer until the visitor signs in (production builds only).
export function VisualizerSignInGate({ access, title, onBack }) {
  return <section className="beta-signin-card visualizer-signin-gate" aria-label="Sign in to view visualizers">
    <span className="beta-signin-eyebrow">SIGN IN TO CONTINUE</span>
    <h2>{title ? `${title}` : 'Sign in to view visualizers'}</h2>
    {access.ready ? <>
      <p>Sign in with Google to open visualizers. The problem list stays open to browse.</p>
      <GoogleSignIn access={access} />
    </> : <p role="status">Checking sign-in…</p>}
    {access.error && <p role="alert">{access.error}</p>}
    {onBack && <button type="button" onClick={onBack}>Back to problems</button>}
  </section>;
}

// One-time question after sign-in. Either answer is stored server-side, so it is not asked again on any device.
export function UpdatesPrompt({ access }) {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const { updates, user } = access;
  if (!backendEnabled || !user || !updates.known || updates.answered) return null;
  async function answer(subscribed) {
    setBusy(true);
    setMessage('');
    try {
      await access.updateSubscription(subscribed);
    } catch (err) {
      setMessage(err?.message || 'Could not save your choice. Please try again.');
    } finally {
      setBusy(false);
    }
  }
  return <aside className="updates-prompt" role="dialog" aria-labelledby="updates-prompt-title">
    <h2 id="updates-prompt-title">Get new visualizer updates?</h2>
    <p>We can email {user.email ? <strong>{user.email}</strong> : 'you'} when new visualizers and features are added. You can change this later in your account.</p>
    <div className="updates-prompt-actions">
      <button type="button" className="access-primary" disabled={busy} onClick={() => answer(true)}>Subscribe to updates</button>
      <button type="button" disabled={busy} onClick={() => answer(false)}>Not now</button>
    </div>
    {message && <p role="alert">{message}</p>}
  </aside>;
}

// Account-dialog control to change the update-email choice at any time.
// Signed-out account view: what signing in gives you, the Google button, and a privacy note.
export function SignInPanel({ access }) {
  return <div className="signin-panel">
    <div className="signin-hero">
      <span className="signin-mark" aria-hidden="true">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><path d="M3 7l4.5 4L12 4l4.5 7L21 7l-2 12H5L3 7z" /></svg>
      </span>
      <div>
        <h3>Welcome to Visualizer Pro</h3>
        <p>Sign in with Google to restore the Pro subscription linked to your account.</p>
      </div>
    </div>
    <ul className="signin-benefits">
      <li>Every implemented visualizer, unlocked</li>
      <li>Guided walkthroughs with narration</li>
      <li>Your plan follows you to any device</li>
    </ul>
    <GoogleSignIn access={access} />
    <p className="signin-note">We only use your Google name and email to find your subscription.</p>
  </div>;
}

// Signed-in account summary: identity card with plan badge, preferences, then account actions.
export function AccountPanel({ access, status, tone = 'free', showRefresh = true, children }) {
  const user = access.user;
  const name = user.displayName || user.email || 'Your account';
  const initial = (name.trim()[0] || '?').toUpperCase();
  return <div className="account-panel">
    <section className="account-card" aria-label="Signed-in account">
      {user.photoURL
        ? <img className="account-avatar" src={user.photoURL} alt="" referrerPolicy="no-referrer" />
        : <span className="account-avatar" aria-hidden="true">{initial}</span>}
      <div className="account-identity">
        <strong>{name}</strong>
        {user.email && user.email !== name && <span>{user.email}</span>}
      </div>
      <span className={`account-badge account-badge--${tone}`}>
        {tone !== 'free' && <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 7l4.5 4L12 4l4.5 7L21 7l-2 12H5L3 7z" /></svg>}
        {status}
      </span>
    </section>
    <section className="account-section" aria-label="Preferences">
      <h3>Preferences</h3>
      <UpdatesToggle access={access} />
    </section>
    {children}
    <div className="account-actions">
      {showRefresh && <button type="button" className="account-btn" onClick={access.refresh}>
        <span aria-hidden="true">↻</span> Refresh access
      </button>}
      <button type="button" className="account-btn account-btn--danger" onClick={access.logout}>Sign out</button>
    </div>
  </div>;
}

export function UpdatesToggle({ access }) {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  if (!backendEnabled || !access.updates.known) return null;
  async function change(subscribed) {
    setBusy(true);
    setMessage('');
    try {
      await access.updateSubscription(subscribed);
    } catch (err) {
      setMessage(err?.message || 'Could not save your choice. Please try again.');
    } finally {
      setBusy(false);
    }
  }
  return <label className="updates-toggle">
    <input type="checkbox" checked={access.updates.subscribed} disabled={busy} onChange={(event) => change(event.target.checked)} />
    <span>Email me when new visualizers are added</span>
    {message && <span role="alert">{message}</span>}
  </label>;
}

let checkoutScript;
function loadCheckout() {
  if (window.Razorpay) return Promise.resolve();
  if (!checkoutScript) checkoutScript = new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = resolve;
    script.onerror = () => { script.remove(); checkoutScript = null; reject(new Error('Could not load checkout. Please retry.')); };
    document.head.append(script);
  });
  return checkoutScript;
}
// Check mark shown in front of each plan feature, in place of a bullet. Colour comes from access.css per theme.
const PLAN_CHECK = <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check mt-0.5 h-4 w-4 shrink-0 text-[#4A6600] dark:text-[#C6FF00]" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg>;

// Red cross in front of a feature the plan does not include. Colour comes from access.css per theme.
const PLAN_CROSS = <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="plan-cross" aria-hidden="true"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>;





function RollingDigit({ digit }) {
  const [shownDigit, setShownDigit] = useState(digit);

  useEffect(() => {
    setShownDigit(digit);
  }, [digit]);

  return (
    <span className="plans-digit-window" aria-hidden="true">
      <motion.span
        className="plans-digit-reel"
        initial={false}
        animate={{ y: `-${shownDigit * 1.2}em` }}
        transition={{
          type: 'spring',
          stiffness: 160,
          damping: 22,
          mass: 0.85,
        }}
      >
        {Array.from({ length: 10 }, (_, number) => (
          <span className="plans-reel-number" key={number}>
            {number}
          </span>
        ))}
      </motion.span>
    </span>
  );
}

function RollingPriceDigits({ value }) {
  const characters = Array.from(String(value));
  const digitPositions = new Array(characters.length);

  let position = 0;

  // Identify digits from right to left. This preserves columns when
  // the price changes from, for example, $9.99 to $10.99.
  for (let i = characters.length - 1; i >= 0; i--) {
    if (/^\d$/.test(characters[i])) {
      digitPositions[i] = position++;
    }
  }

  return (
    <span
      className="plans-rolling-price"
      aria-label={String(value)}
    >
      {characters.map((character, index) => {
        if (/^\d$/.test(character)) {
          return (
            <RollingDigit
              key={`digit-${digitPositions[index]}`}
              digit={Number(character)}
            />
          );
        }

        return (
          <span
            className="plans-static-character"
            key={`symbol-${index}-${character}`}
            aria-hidden="true"
          >
            {character === ' ' ? '\u00A0' : character}
          </span>
        );
      })}
    </span>
  );
}

function AnimatedBillingPeriod({ children }) {
  return (
    <span className="plans-period-window">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={children}
          className="plans-period-label"
          initial={{ y: -8, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 8, opacity: 0 }}
          transition={{
            duration: 0.22,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          {children}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}


export function Plans({ access, reason }) {
  const [pending, setPending] = useState(false);

  // Exact catalogue counts (see CATALOG_COUNTS in policy.js).
  const counts = CATALOG_COUNTS;

  const [message, setMessage] = useState('');
  const [cycle, setCycle] = useState('monthly');
  const [currency, setCurrency] = useState(defaultCurrency);
  const [eduEmail, setEduEmail] = useState('');
  const [eduCode, setEduCode] = useState('');
  const [eduSent, setEduSent] = useState(false);
  const [eduBusy, setEduBusy] = useState(false);
  const [eduMessage, setEduMessage] = useState('');

  const selected = planFor(cycle, currency);

  async function purchase(plan, dialog) {
    if (BETA_FREE_ACCESS) return;

    if (!access.user) {
      await access.login();
      return;
    }

    const restoreDialog = () => {
      if (dialog?.isConnected && !dialog.open) {
        dialog.showModal();
      }
    };

    setPending(true);
    setMessage('');

    try {
      await loadCheckout();

      const order = await accessCall('createProOrder', {
        plan,
        currency,
      });

      trackEvent('begin_checkout', {
        plan,
        currency: order.currency,
        value: order.amount / 100,
      });

      const checkout = new window.Razorpay({
        key: order.key,
        order_id: order.id,
        amount: order.amount,
        currency: order.currency,
        name: 'Visualizer Pro',
        description: `Pro · ${planFor(plan, currency).label}`,
        prefill: {
          email: access.user.email || '',
        },
        modal: {
          ondismiss: () => {
            setPending(false);
            restoreDialog();
          },
        },
        handler: async (payment) => {
          try {
            await accessCall('verifyProPayment', payment);

            trackEvent('purchase', {
              plan,
              currency: order.currency,
              value: order.amount / 100,
              transaction_id: payment.razorpay_payment_id,
            });

            await access.refresh();
            setMessage('Payment verified. Your Pro access is ready.');
          } catch {
            setMessage(
              'We could not confirm access yet. Use Refresh access below; do not pay again.'
            );
          } finally {
            setPending(false);
            restoreDialog();
          }
        },
      });

      checkout.on('payment.failed', () => {
        setPending(false);
        setMessage('Payment failed. No Pro access was activated.');
      });

      // Native dialogs sit above Razorpay's body-mounted iframe and make it
      // inert. Yield the top layer until checkout completes or is dismissed.
      dialog?.close();
      checkout.open();
    } catch (err) {
      setMessage(
        err.message || 'Checkout could not start. Please retry.'
      );
      setPending(false);
      restoreDialog();
    }
  }

  return (
    <>
      <p>
        {BETA_FREE_ACCESS
          ? 'Everything is free during beta. Sign in to unlock Pro problems; no payment required.'
          : reason || 'Learn the foundations free. Go further with Pro.'}
      </p>

      {!BETA_FREE_ACCESS && !access.user && (
        <GoogleSignIn access={access} />
      )}

      {!BETA_FREE_ACCESS && access.user && (
        <button className="access-refresh" onClick={access.refresh}>Refresh access</button>
      )}

      <p role="status">{message || access.error}</p>

      {access.user && (
        <p className="plan-current">
          <strong>Current plan:</strong>{' '}
          {access.pro && access.account?.paid && access.account?.paidExpiresAt
            ? <>Pro until {new Date(access.account.paidExpiresAt).toLocaleDateString()}</>
            : access.pro && access.account?.trialActive && access.account?.trialEndsAt
              ? <>Free 30 days until {new Date(access.account.trialEndsAt).toLocaleString()}</>
              : access.pro
                ? 'Pro'
                : access.account?.eduVerified
                  ? 'Education (verified school email)'
                  : 'Free'}
        </p>
      )}

      <div className="plan-grid">
        {/* FREE PLAN */}
        <section className="plan-card">
          <span className="access-eyebrow">FREE</span>

          <h3>$0</h3>

          <ul className="plan-checks">
            <li>
              {PLAN_CHECK}{NEETCODE_FREE_COUNT} NeetCode problems free with Google sign-in
            </li>
            <li>
              {PLAN_CHECK}Guided tour in Help &amp; tutorial
            </li>
            <li>
              {PLAN_CHECK}AI assistant on the hosted model: 3 chats a day
            </li>
            <li>
              {PLAN_CHECK}AI assistant with your own Ollama Local, Ollama Cloud or Gemini key
            </li>
            <li className="plan-unavailable">
              {PLAN_CROSS}Code playground (Pro only)
            </li>
            <li className="plan-unavailable">
              {PLAN_CROSS}{(counts.total - NEETCODE_FREE_COUNT).toLocaleString('en-US')} more visualizers, including the rest of NeetCode, Medium and all Hard problems (Pro only)
            </li>
            <li className="plan-unavailable">
              {PLAN_CROSS}Kimi K3.1 Pro assistant with its monthly chat and token budget (Pro only)
            </li>
          </ul>

          <small>
            {BETA_FREE_ACCESS
              ? 'Beta also includes every Pro feature below, for everyone.'
              : 'Pro includes full playground access.'}
          </small>
        </section>

        {/* PRO PLAN */}
        {/* EDUCATION PLAN */}
        <section className="plan-card plan-edu">
          <span className="access-eyebrow">EDUCATION</span>

          <h3>Free with a .edu email</h3>

          {access.account?.eduVerified ? (
            <p role="status"><strong>Verified:</strong> your school email is confirmed.</p>
          ) : (
            <div className="edu-verify">
              <form
                onSubmit={async (event) => {
                  event.preventDefault();
                  setEduBusy(true); setEduMessage('');
                  try {
                    await accessCall('requestEduCode', { email: eduEmail });
                    setEduSent(true);
                    setEduMessage('Code sent. Check your school inbox, and the spam folder.');
                  } catch (error) { setEduMessage(error.message || 'Could not send the code.'); }
                  finally { setEduBusy(false); }
                }}
              >
                <label>
                  School email
                  <input type="email" required value={eduEmail} onChange={(e) => setEduEmail(e.target.value)} placeholder="you@university.edu" disabled={eduBusy} />
                </label>
                <button type="submit" disabled={!access.user || eduBusy || !eduEmail}>{eduSent ? 'Send a new code' : 'Send code'}</button>
              </form>
              {eduSent && (
                <form
                  onSubmit={async (event) => {
                    event.preventDefault();
                    setEduBusy(true); setEduMessage('');
                    try {
                      const result = await accessCall('verifyEduCode', { code: eduCode });
                      if (result.verified) { setEduMessage('Verified. Education access is on.'); await access.refresh(); }
                      else setEduMessage(`That code is not right. ${result.attemptsLeft} attempts left.`);
                    } catch (error) { setEduMessage(error.message || 'Could not verify the code.'); }
                    finally { setEduBusy(false); }
                  }}
                >
                  <label>
                    6-digit code
                    <input inputMode="numeric" autoComplete="one-time-code" maxLength={6} pattern="[0-9]{6}" required value={eduCode} onChange={(e) => setEduCode(e.target.value.replace(/\D/g, ''))} disabled={eduBusy} />
                  </label>
                  <button type="submit" disabled={eduBusy || eduCode.length !== 6}>Verify</button>
                </form>
              )}
              {!access.user && <p className="access-notice">Sign in with Google first, then request the code.</p>}
              {eduMessage && <p role="status">{eduMessage}</p>}
            </div>
          )}

          <ul className="plan-checks">
            <li>
              {PLAN_CHECK}All {counts.free.toLocaleString('en-US')} free visualizers: Basics, Easy and selected Medium
            </li>
            <li>
              {PLAN_CHECK}Guided tour in Help &amp; tutorial
            </li>
            <li>
              {PLAN_CHECK}AI assistant on the hosted model: 3 chats a day
            </li>
            <li>
              {PLAN_CHECK}AI assistant with your own Ollama Local, Ollama Cloud or Gemini key
            </li>
            <li className="plan-unavailable">
              {PLAN_CROSS}Code playground (Pro only)
            </li>
            <li className="plan-unavailable">
              {PLAN_CROSS}The rest of the visualizers (Pro only)
            </li>
          </ul>

          <small>
            Sign in with Google using a verified .edu (or .ac) address. Other accounts get the {NEETCODE_FREE_COUNT} free NeetCode problems instead.
          </small>
        </section>

        <section className="plan-card plan-pro">
          <span className="access-eyebrow">VISUALIZER PRO</span>

          <h3>Unlimited playground. More practice.</h3>

          {/* BILLING CYCLE */}
          <div
            className="plans-toggle"
            role="tablist"
            aria-label="Billing period"
            onKeyDown={(event) =>
              tabKeyNav(event, Object.keys(CYCLES), cycle, setCycle)
            }
          >
            {Object.keys(CYCLES).map((key) => (
              <button
                type="button"
                role="tab"
                key={key}
                id={'billing-tab-' + key}
                className="plans-toggle-btn"
                aria-selected={cycle === key}
                tabIndex={cycle === key ? 0 : -1}
                onClick={() => setCycle(key)}
              >
                {cycle === key && (
                  <motion.span
                    className="plans-toggle-indicator"
                    layoutId="billing-toggle-indicator"
                    transition={{
                      type: 'spring',
                      stiffness: 420,
                      damping: 34,
                    }}
                  />
                )}

                <span className="plans-toggle-label">
                  {key === 'monthly'
                    ? 'Monthly'
                    : key === 'annual'
                      ? 'Yearly'
                      : 'Lifetime'}
                </span>
              </button>
            ))}
          </div>

          {/* CURRENCY */}
          <div
            className="plans-toggle plans-currency-toggle"
            role="tablist"
            aria-label="Currency"
            onKeyDown={(event) =>
              tabKeyNav(event, ['USD', 'INR'], currency, setCurrency)
            }
          >
            {['USD', 'INR'].map((code) => (
              <button
                type="button"
                role="tab"
                key={code}
                id={'currency-tab-' + code}
                className="plans-toggle-btn"
                aria-selected={currency === code}
                tabIndex={currency === code ? 0 : -1}
                onClick={() => setCurrency(code)}
              >
                {currency === code && (
                  <motion.span
                    className="plans-toggle-indicator"
                    layoutId="currency-toggle-indicator"
                    transition={{
                      type: 'spring',
                      stiffness: 420,
                      damping: 34,
                    }}
                  />
                )}

                <span className="plans-toggle-label">{code}</span>
              </button>
            ))}
          </div>

          {/* ANIMATED PRICE */}
          <div className="plans-price" aria-live="polite">
            <strong className="plans-price-amount">
              <RollingPriceDigits
                value={BETA_FREE_ACCESS ? '$0' : selected.display}
              />
            </strong>

            {!BETA_FREE_ACCESS && (
              <AnimatedBillingPeriod>
                {CYCLES[cycle].period}
              </AnimatedBillingPeriod>
            )}

            {BETA_FREE_ACCESS && (
              <span className="plans-price-beta">
                Free during beta
              </span>
            )}
          </div>

          {/* ANIMATED SAVINGS */}
          <div className="plans-saving-slot">
            <AnimatePresence initial={false}>
              {!BETA_FREE_ACCESS && cycle === 'annual' && (
                <motion.p
                  key="annual-saving"
                  className="plans-saving"
                  initial={{ opacity: 0, y: 7, filter: 'blur(3px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, y: -5, filter: 'blur(2px)' }}
                  transition={{ duration: 0.22 }}
                >
                  <span className="plans-saving-icon">✦</span>
                  Save{' '}
                  {formatPrice(
                    12 * PRICES[currency].monthly -
                    PRICES[currency].annual,
                    currency
                  )}{' '}
                  a year
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          {BETA_FREE_ACCESS ? (
            <p role="status">
              <strong>Beta stage: no payment required.</strong> Sign in for
              free access to every Pro problem during beta. Free problems and
              the code playground remain open without sign-in.
            </p>
          ) : !access.user || access.account?.trialAvailable ? (
            <p>
              Sign in to get free Pro for 30 days. No card required and no automatic charge.
            </p>
          ) : access.account?.trialEndsAt && !access.account?.trialActive ? (
            <p>
              You have already used your free 30 days (ended{' '}
              {new Date(access.account.trialEndsAt).toLocaleString()}).
            </p>
          ) : null}

          {access.account?.trialActive && access.pro && (
            <p role="status">
              Free 30 days active until{' '}
              {new Date(access.account.trialEndsAt).toLocaleString()}.
            </p>
          )}

          {!BETA_FREE_ACCESS &&
            (!access.user || access.account?.trialAvailable) && (
              <VenomButton
                contained
                topOnly
                flood={false}
                captureRadius={18}
                senseRadius={80}
                holdRadius={65}
                maxTendrils={3}
                thickness={0.5}
                className="plan-venom-action"
                disabled={pending || access.busy || !backendEnabled}
                onClick={access.startTrial}
              >
                {'Get free Pro for 30 days'}
              </VenomButton>
            )}

          <ul className="plan-checks">
            <li>{PLAN_CHECK}Everything in Free</li>
            <li>{PLAN_CHECK}Unlimited code playground time</li>
            <li>
              {PLAN_CHECK}All {counts.total.toLocaleString('en-US')} visualizers, including {counts.pro.toLocaleString('en-US')} Pro-only problems
            </li>
            <li>
              {PLAN_CHECK}Kimi K3.1 Pro assistant on every problem: 80 chats and 640,000 tokens a month
            </li>
            <li>
              {PLAN_CHECK}New visualizers included during beta
            </li>
          </ul>

          {access.account?.trialEndsAt && !access.pro ? (
            <p>
              Your free 30 days have ended. Subscribe to continue with Pro, or
              keep using the free problem visualizers.
            </p>
          ) : null}

          {!BETA_FREE_ACCESS && (
            <button
              type="button"
              className="plan-purchase-action"
              disabled={
                pending ||
                access.busy ||
                !checkoutEnabled ||
                (access.pro && access.account?.paid)
              }
              onClick={(event) =>
                purchase(
                  cycle,
                  event.currentTarget.closest('dialog')
                )
              }
            >
              <span className="plan-purchase-copy">
                <strong>
                  {access.pro && access.account?.paid
                    ? 'Paid Pro active'
                    : pending
                      ? 'Opening checkout…'
                      : 'Get Pro'}
                </strong>

                <span>
                  <RollingPriceDigits value={selected.display} />
                  {' / '}
                  <AnimatedBillingPeriod>
                    {selected.label}
                  </AnimatedBillingPeriod>
                </span>
              </span>

              <span
                className="plan-purchase-arrow"
                aria-hidden="true"
              >
                ↗
              </span>
            </button>
          )}

          {!BETA_FREE_ACCESS && (
            <p className="plan-access-length" role="status">
              {access.pro && access.account?.paid && access.account?.paidExpiresAt
                ? <>Pro access until <strong>{new Date(access.account.paidExpiresAt).toLocaleString()}</strong>.</>
                : <>{selected.label.startsWith('month') || selected.label.startsWith('year')
                  ? <>This plan lasts {selected.label.includes('365') ? '365' : '30'} days from the moment payment is confirmed. The exact end date and time appear here once Pro is active.</>
                  : <>Lifetime access has no end date.</>}</>}
            </p>
          )}

          {!BETA_FREE_ACCESS && (
            <small>
              Yearly plan: {planFor('annual', currency).display} for 365 days,
              instead of {planFor('monthly', currency).display} a month.
              Lifetime is a one-time {planFor('lifetime', currency).display}
              {' '}with no renewal. If you buy during your free 30 days, your paid
              time starts after they end.
            </small>
          )}

          <small>
            {BETA_FREE_ACCESS
              ? 'No payment, countdown or automatic charge. Reference prices are not charged during beta.'
              : 'One-time payment. No automatic renewal.'}{' '}
            Catalog-only entries are coming soon. AI provider limits remain
            separate.
          </small>

          {!BETA_FREE_ACCESS && !checkoutEnabled && (
            <p className="access-notice">
              Pro purchases are coming soon. Checkout is not open yet.
            </p>
          )}
        </section>
      </div>
    </>
  );
}


// Playground uses the same account-level Pro entitlement as the catalogue.
// No timers, session leases, daily quotas or per-run network checks.
export function PlaygroundGate({ access, onPlans, children }) {
  const previouslyAllowed = useRef(false);
  if (access.pro) previouslyAllowed.current = true;
  if (BETA_FREE_ACCESS) return children;
  const checking = !access.ready || (access.user && !access.accountReady && backendEnabled);
  return <div className="playground-access-wrap">
    {previouslyAllowed.current && <div className="playground-access-body" inert={!access.pro ? true : undefined} style={!access.pro ? { visibility: 'hidden' } : undefined}>{children}</div>}
    {!access.pro && <div className="access-gate">
      <h2>{checking ? 'Checking your account…' : 'Playground is included with Pro'}</h2>
      <p>{checking ? 'Loading your saved access.' : 'Your Pro account unlocks the full playground, with no daily timer or device restrictions. Active free days also include full access.'}</p>
      {!checking && !access.user && <GoogleSignIn access={access} />}
      {!checking && <button className="access-primary" onClick={onPlans}>See Pro plans</button>}
      {!checking && access.user && <button className="access-refresh" onClick={access.refresh}>Refresh access</button>}
      {access.error && <p role="alert">{access.error}</p>}
    </div>}
  </div>;
}

// Refund request for a recent paid purchase. The server enforces the 7-day rule
// and the single pending refund; this component only explains and asks.
export function RefundRequest({ access }) {
  const [phase, setPhase] = useState('idle');
  const [message, setMessage] = useState('');
  const [confirming, setConfirming] = useState(false);
  if (!access.user || !access.account?.paid) return null;
  async function request() {
    setPhase('busy');
    setMessage('');
    try {
      await accessCall('requestRefund');
      setPhase('done');
      setMessage('Refund requested. Razorpay usually processes it within 7 working days, then your bank may take 5 to 10 business days. Pro access ends when the refund is confirmed.');
    } catch (error) {
      setPhase('error');
      setMessage(error?.message || 'The refund could not be requested. Please try again.');
    }
  }
  return <section className="refund-request" aria-labelledby="refund-title">
    <h3 id="refund-title">Refund</h3>
    <p>A full refund is available for a Pro purchase made within the last 7 days, sent to your original payment method. <a href="/terms.html" target="_blank" rel="noreferrer">Terms and refunds</a></p>
    {!confirming ? <button type="button" onClick={() => setConfirming(true)} disabled={phase === 'busy' || phase === 'done'}>Request refund</button> : <div role="group" aria-label="Confirm refund">
      <p>Request a refund for your most recent Pro purchase?</p>
      <button type="button" className="access-primary" onClick={request} disabled={phase === 'busy'}>Yes, request refund</button>
      <button type="button" onClick={() => setConfirming(false)} disabled={phase === 'busy'}>Cancel</button>
    </div>}
    {message && <p role={phase === 'error' ? 'alert' : 'status'}>{message}</p>}
  </section>;
}
