// Minor units per currency (cents for USD, paise for INR). Keep in step with src/access/policy.js.
// Lifetime uses 36500 days so the existing expiry logic applies unchanged.
export const PRICES = {
  USD: { monthly: 214, annual: 1613, lifetime: 5378 },
  INR: { monthly: 19900, annual: 149900, lifetime: 499900 },
};
export const CURRENCIES = Object.keys(PRICES);
export const PLANS = {
  monthly: { days: 30 },
  annual: { days: 365 },
  lifetime: { days: 36500 },
};
export function priceFor(plan, currency) {
  return Object.hasOwn(PRICES, currency || '') && Object.hasOwn(PRICES[currency], plan) ? PRICES[currency][plan] : null;
}
// Free Pro days granted once per account at sign-in (user-facing copy calls these "free 30 days").
export const TRIAL_MS = 30 * 86400000;
// Free plan: one Pro problem can be unlocked per UTC day. The unlock is kept in accounts/{uid}.dailyUnlock.
const DAY_MS = 86400000;
function dayKey(now) { return new Date(now).toISOString().slice(0, 10); }
function nextDayStart(now) { return Math.floor(now / DAY_MS + 1) * DAY_MS; }
export function dailyUnlockStatus(data = {}, now = Date.now()) {
  const used = data.dailyUnlock?.day === dayKey(now);
  return {
    dailyUnlockAvailable: !used,
    unlockedProblem: used ? String(data.dailyUnlock.number) : null,
    dailyUnlockResetsAt: nextDayStart(now),
  };
}
export function dailyUnlockGrant(data = {}, number, now = Date.now()) {
  if (!dailyUnlockStatus(data, now).dailyUnlockAvailable) return null;
  return { dailyUnlock: { day: dayKey(now), number: String(number) } };
}
export function status(data = {}, now = Date.now()) {
  const paidExpiresAt = Number(data.expiresAt || 0);
  const trialEndsAt = Number(data.trialEndsAt || 0);
  const paid = paidExpiresAt > now;
  const trialActive = !paid && trialEndsAt > now;
  return {
    pro: paid || trialActive,
    paid,
    expiresAt: Math.max(paidExpiresAt, trialEndsAt),
    paidExpiresAt,
    trialEndsAt,
    trialActive,
    trialAvailable: data.trialStartedAt == null && !paidExpiresAt && !trialEndsAt,
    eduVerified: Boolean(data.eduVerifiedEmail),
  };
}
export function trialStart(data = {}, now = Date.now()) {
  return status(data, now).trialAvailable ? { trialStartedAt: now, trialEndsAt: now + TRIAL_MS } : null;
}
export function entitlementEnd(current, days, now) { return Math.max(current || 0, now) + days * 86400000; }
// Refunds: a paid order can be refunded in full within 7 days of payment.
export const REFUND_WINDOW_MS = 7 * 86400000;
export function refundable(order = {}, now = Date.now()) {
  return order.status === 'paid' && Boolean(order.paymentId) && Number(order.paidAt || 0) > now - REFUND_WINDOW_MS;
}
