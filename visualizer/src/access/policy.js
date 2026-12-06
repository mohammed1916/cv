// While the site is in beta, Pro problems are free after sign-in; the playground remains free for everyone.
// The cloud-function access checks are skipped while this is true. Set it to
// false to require an active Pro account for the playground.
export const BETA_FREE_ACCESS = false;
// Minor units per currency (cents for USD, paise for INR). Keep in step with functions/policy.js.
export const PRICES = {
  USD: { monthly: 214, annual: 1613, lifetime: 5378 },
  INR: { monthly: 19900, annual: 149900, lifetime: 499900 },
};
export const CURRENCY_LABELS = { USD: 'USD', INR: 'INR' };
export function formatPrice(minor, currency) {
  if (currency === 'INR') return '\u20b9' + Math.round(minor / 100).toLocaleString('en-IN');
  return '$' + (minor / 100).toFixed(2).replace(/\.00$/, '');
}
const PLAN_META = {
  monthly: { label: 'month (30 days)', days: 30 },
  annual: { label: 'year (365 days)', days: 365 },
  lifetime: { label: 'one-time, lifetime', days: 36500 },
};
export function planFor(cycle, currency = 'USD') {
  const cur = PRICES[currency] ? currency : 'USD';
  const amount = PRICES[cur][cycle];
  return { ...PLAN_META[cycle], amount, currency: cur, display: formatPrice(amount, cur) };
}
// Browsers in India default to rupees; everyone else sees dollars. Visitors can switch either way.
export function defaultCurrency() {
  try {
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (zone === 'Asia/Kolkata' || String(navigator.language || '').endsWith('-IN')) return 'INR';
  } catch { /* fall through to USD */ }
  return 'USD';
}
export const PLANS = { monthly: planFor('monthly', 'USD'), annual: planFor('annual', 'USD'), lifetime: planFor('lifetime', 'USD') };
// A useful sample of the next step after Easy: arrays, windows, lists, trees,
// graphs, backtracking and dynamic programming. Basics always remain free.
export const FREE_MEDIUM = new Set(['2', '3', '11', '15', '33', '49', '53', '56', '62', '78', '98', '102', '198', '200', '238', '2333']);
// Education tier: a signed-in account with a verified education email (.edu, .edu.xx, .ac.xx) keeps the
// full free list above. Every other signed-in account gets only the first 15 NeetCode 150 problems free.
export const NEETCODE_FREE_NUMBERS = new Set(['217', '242', '1', '49', '347', '271', '238', '36', '128', '125', '167', '15', '11', '42', '121']);
export const NEETCODE_FREE_COUNT = NEETCODE_FREE_NUMBERS.size;
let educationTier = false;
export function setEducationTier(on) { educationTier = Boolean(on); }
export function isEducationEmail(email) {
  return /\.(edu|ac)(\.[a-z]{2})?$/i.test(String(email || '').split('@').pop() || '');
}
// Free access for the current account: edu accounts get the Basics/Easy/Medium list, other accounts get the NeetCode 15.
export function isFreeProblem(problem) {
  if (!problem) return false;
  if (!educationTier) return NEETCODE_FREE_NUMBERS.has(String(problem.number));
  if ((problem.tags || []).includes('Basics')) return true;
  if (problem.difficulty === 'Easy') return true;
  return FREE_MEDIUM.has(String(problem.number));
}
// Free plan: today's single daily unlock opens this problem until the account's reset time.
// The server decides which problem is unlocked; this only reads its answer, so a stale cache past reset is never trusted.
export function unlockedToday(account, number, now = Date.now()) {
  return Boolean(account?.unlockedProblem && account.unlockedProblem === String(number) && Number(account.dailyUnlockResetsAt || 0) > now);
}
// Counts free and Pro problems straight from catalogue rows ([folder, number, title, slug, difficulty, tags, accent]),
// using the same rule as isFreeProblem. Lets the plan cards show live numbers instead of a typed-in constant.
export function countPlanProblems(rows) {
  let free = 0;
  for (const row of rows) {
    if (isFreeProblem({ number: row[1], difficulty: row[4], tags: row[5] })) free += 1;
  }
  return { free, pro: rows.length - free, total: rows.length };
}

// Exact catalogue counts (4,089 visualizers). scripts/count check in functions/catalogCounts.test.js keeps these in step with the catalogue.
export const CATALOG_COUNTS = { total: 4089, free: 1012, pro: 3077 };

// "Free" problems open after sign-in; "Pro" problems need a Pro account. Labels never imply the other.
export function accessLabel(problem, pro = false, signedIn = false) {
  if (!problem.implemented) return 'Coming soon';
  if (BETA_FREE_ACCESS) return isFreeProblem(problem) ? 'Free' : pro ? 'Beta · Unlocked' : 'Free beta · Sign in';
  if (isFreeProblem(problem)) return signedIn || !SIGN_IN_FOR_VISUALIZERS ? 'Free' : 'Free · Sign in';
  if (pro) return 'Pro · Unlocked';
  return !signedIn && SIGN_IN_FOR_VISUALIZERS ? 'Pro · Sign in' : '🔒 Pro';
}

export function hasProAccess({ user, realPro = false, debugPro = false }, beta = BETA_FREE_ACCESS) {
  return beta ? Boolean(user) : Boolean(realPro || debugPro);
}

// Production requires a signed-in Google account to open any visualizer. The Vite
// development server (npm run dev) stays open so every page can be navigated.
export const SIGN_IN_FOR_VISUALIZERS = !import.meta.env?.DEV;
export function visualizerAccessBlocked(user, required = SIGN_IN_FOR_VISUALIZERS) {
  return Boolean(required && !user);
}
