import test from 'node:test';
import assert from 'node:assert/strict';
import { status, entitlementEnd, PLANS, PRICES, priceFor, trialStart, TRIAL_MS, refundable, REFUND_WINDOW_MS, dailyUnlockStatus, dailyUnlockGrant } from './policy.js';

test('free plan unlocks one Pro problem per UTC day and resets at the next midnight', () => {
  const day = Date.UTC(2026, 11, 5, 9, 0, 0);
  const first = dailyUnlockGrant({}, 1234, day);
  assert.deepEqual(first, { dailyUnlock: { day: '2026-12-05', number: '1234' } });
  const used = { ...first };
  assert.equal(dailyUnlockStatus(used, day + 1000).dailyUnlockAvailable, false);
  assert.equal(dailyUnlockStatus(used, day + 1000).unlockedProblem, '1234');
  assert.equal(dailyUnlockGrant(used, 99, day + 1000), null, 'a second problem the same day is refused');
  assert.equal(dailyUnlockGrant(used, 1234, day + 2000)?.dailyUnlock.number, undefined, 'same-day grant is not repeated');
  const nextDay = Date.UTC(2026, 11, 6, 0, 0, 1);
  assert.equal(dailyUnlockStatus(used, nextDay).dailyUnlockAvailable, true);
  assert.equal(dailyUnlockStatus(used, nextDay).unlockedProblem, null);
  assert.equal(dailyUnlockStatus(used, day).dailyUnlockResetsAt, Date.UTC(2026, 11, 6));
});
import { isFreeProblem, accessLabel, setEducationTier, isEducationEmail, PRICES as UI_PRICES, PLANS as UI_PLANS } from '../src/access/policy.js';
const UI_PLAN_DAYS = Object.fromEntries(Object.keys(UI_PLANS).map(key => [key, UI_PLANS[key].days]));
const now = Date.parse('2026-09-10T10:00:00Z');
test('entitlements expire and renewal extends only the remaining period', () => {
  assert.equal(status({ expiresAt: now }, now).pro, false);
  assert.equal(status({ expiresAt: now + 1 }, now).pro, true);
  assert.equal(entitlementEnd(now - 1, 30, now), now + 30 * 86400000);
  assert.equal(entitlementEnd(now + 1000, 30, now), now + 1000 + 30 * 86400000);
});
test('UI prices match trusted backend amounts in every currency', () => {
  for (const currency of Object.keys(PRICES)) {
    for (const plan of Object.keys(PLANS)) {
      assert.equal(UI_PRICES[currency][plan], PRICES[currency][plan], `${currency} ${plan}`);
      assert.equal(priceFor(plan, currency), PRICES[currency][plan]);
      assert.equal(UI_PLAN_DAYS[plan], PLANS[plan].days);
    }
  }
  assert.equal(priceFor('monthly', 'EUR'), null);
});

test('normal accounts: only the first 15 NeetCode problems are free; edu accounts keep the Basics, Easy and Medium list', () => {
  const hard = { implemented: true, difficulty: 'Hard', number: '42', tags: [] };
  const easy = { implemented: true, difficulty: 'Easy', number: '20', tags: [] };
  setEducationTier(false);
  assert.equal(isFreeProblem({ ...hard, number: '1' }), true);
  assert.equal(isFreeProblem({ ...hard, number: '217' }), true);
  assert.equal(isFreeProblem(easy), false);
  assert.equal(isFreeProblem({ ...hard, number: '2' }), false);
  setEducationTier(true);
  assert.equal(isFreeProblem(hard), false);
  assert.equal(isFreeProblem({ ...hard, tags: ['Basics'] }), true);
  assert.equal(isFreeProblem(easy), true);
  assert.equal(isFreeProblem({ ...hard, difficulty: 'Medium', number: '2' }), true);
  assert.equal(isFreeProblem({ ...hard, difficulty: 'Medium', number: '4' }), false);
  assert.equal(accessLabel({ ...hard, implemented: false }, false, true), 'Coming soon');
  setEducationTier(false);
});

test('education emails: verified .edu, .edu.xx and .ac.xx domains only', () => {
  assert.equal(isEducationEmail('student@college.edu'), true);
  assert.equal(isEducationEmail('student@uni.edu.au'), true);
  assert.equal(isEducationEmail('student@uni.ac.uk'), true);
  assert.equal(isEducationEmail('someone@gmail.com'), false);
  assert.equal(isEducationEmail('someone@edu-tools.com'), false);
});

test('free 30 days last exactly 30 days and cannot be restarted or granted after paid access', () => {
  const trial = trialStart({}, now);
  assert.equal(TRIAL_MS, 30 * 86400000);
  assert.equal(trial.trialEndsAt, now + TRIAL_MS);
  assert.equal(status(trial, now).trialActive, true);
  assert.equal(status(trial, now + TRIAL_MS - 1).pro, true);
  assert.equal(status(trial, now + TRIAL_MS).pro, false);
  assert.equal(status(trial, now + TRIAL_MS).trialAvailable, false);
  assert.equal(trialStart(trial, now + TRIAL_MS), null);
  assert.equal(trialStart({ expiresAt: now - 1 }, now), null);
  assert.equal(trialStart({ expiresAt: now + 1 }, now), null);
});

test('purchase during trial keeps its remaining time without changing the trial deadline', () => {
  const trial = trialStart({}, now);
  const expiresAt = entitlementEnd(status(trial, now + 1000).expiresAt, PLANS.monthly.days, now + 1000);
  assert.equal(expiresAt, trial.trialEndsAt + 30 * 86400000);
  assert.equal(status({ ...trial, expiresAt }, now).paid, true);
  assert.equal(status({ ...trial, expiresAt }, now).trialActive, false);
});

test('refunds: only a recent, unrefunded paid order with a payment id qualifies', () => {
  const paid = { status: 'paid', paymentId: 'pay_1', paidAt: now - 1000 };
  assert.equal(refundable(paid, now), true);
  assert.equal(refundable({ ...paid, paidAt: now - REFUND_WINDOW_MS - 1 }, now), false);
  assert.equal(refundable({ ...paid, status: 'refund_requested' }, now), false);
  assert.equal(refundable({ ...paid, status: 'refunded' }, now), false);
  assert.equal(refundable({ ...paid, paymentId: undefined }, now), false);
  assert.equal(refundable({ status: 'created' }, now), false);
});
