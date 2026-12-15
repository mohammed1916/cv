import test from 'node:test'
import assert from 'node:assert/strict'
import { buildTrace, parseInput, phases } from './algorithm.js'

const PHASES = phases.map(phase => phase.id)

function checkFrames(run) {
  assert.ok(run.frames.length > 0)
  for (const frame of run.frames) {
    assert.ok(PHASES.includes(frame.phase), frame.phase)
    assert.ok(Number.isInteger(frame.activeLine) && frame.activeLine >= 1)
    assert.ok(Number.isInteger(frame.pythonLine) && frame.pythonLine >= 1)
    assert.ok(frame.message.length > 0)
    assert.ok(Array.isArray(frame.table.columns) && Array.isArray(frame.table.rows))
  }
  assert.equal(run.frames.at(-1).phase, 'output')
  assert.deepEqual(run.frames.at(-1).table.rows, run.result)
}

const ev = (event_id, user_id, event_date, event_type, plan_name, monthly_amount) => ({ event_id, user_id, event_date, event_type, plan_name, monthly_amount })
const run = rows => buildTrace(parseInput(JSON.stringify({ subscription_events: rows })))

test('sample keeps the five users that pass all four rules', () => {
  const result = run([
    ev(1, 1, '2026-01-01', 'start', 'standard', 40), ev(2, 1, '2026-02-15', 'upgrade', 'premium', 90), ev(3, 1, '2026-03-20', 'downgrade', 'basic', 18),
    ev(4, 2, '2026-01-05', 'start', 'premium', 60), ev(5, 2, '2026-03-10', 'downgrade', 'standard', 30),
    ev(6, 3, '2026-01-01', 'start', 'premium', 60), ev(7, 3, '2026-03-05', 'downgrade', 'basic', 29),
    ev(8, 4, '2026-01-01', 'start', 'standard', 40), ev(9, 4, '2026-03-02', 'downgrade', 'basic', 19),
    ev(10, 5, '2026-01-01', 'start', 'premium', 80), ev(11, 5, '2026-03-01', 'downgrade', 'basic', 30),
    ev(12, 6, '2026-01-01', 'start', 'premium', 80), ev(13, 6, '2026-03-05', 'upgrade', 'premium', 80), ev(14, 6, '2026-03-05', 'downgrade', 'basic', 18),
    ev(15, 7, '2026-01-01', 'start', 'premium', 80), ev(16, 7, '2026-03-05', 'downgrade', 'basic', 18), ev(17, 7, '2026-03-05', 'cancel', null, 0),
    ev(18, 8, '2026-01-01', 'start', 'premium', 80), ev(19, 8, '2026-02-01', 'cancel', null, 0), ev(20, 8, '2026-03-05', 'start', 'basic', 18),
    ev(21, 9, '2026-01-10', 'start', 'premium', 90), ev(22, 9, '2026-02-01', 'downgrade', 'standard', 40), ev(23, 9, '2026-03-20', 'downgrade', 'basic', 15),
  ])
  assert.deepEqual(result.result, [
    { user_id: 1, current_plan: 'basic', current_monthly_amount: 18, historical_max: 90, days_as_subscriber: 78 },
    { user_id: 9, current_plan: 'basic', current_monthly_amount: 15, historical_max: 90, days_as_subscriber: 69 },
    { user_id: 3, current_plan: 'basic', current_monthly_amount: 29, historical_max: 60, days_as_subscriber: 63 },
    { user_id: 6, current_plan: 'basic', current_monthly_amount: 18, historical_max: 80, days_as_subscriber: 63 },
    { user_id: 4, current_plan: 'basic', current_monthly_amount: 19, historical_max: 40, days_as_subscriber: 60 },
  ])
  checkFrames(result)
})

test('exactly 50 percent of the peak is excluded', () => {
  const result = run([ev(1, 2, '2026-01-05', 'start', 'premium', 60), ev(2, 2, '2026-03-10', 'downgrade', 'standard', 30)])
  assert.deepEqual(result.result, [])
  checkFrames(result)
})

test('59 days is excluded and exactly 60 days is included', () => {
  assert.deepEqual(run([ev(1, 5, '2026-01-01', 'start', 'premium', 80), ev(2, 5, '2026-03-01', 'downgrade', 'basic', 30)]).result, [])
  assert.equal(run([ev(1, 4, '2026-01-01', 'start', 'standard', 40), ev(2, 4, '2026-03-02', 'downgrade', 'basic', 19)]).result.length, 1)
})

test('a same-day tie uses the higher event_id, and a cancel excludes the user', () => {
  assert.deepEqual(run([ev(1, 7, '2026-01-01', 'start', 'premium', 80), ev(2, 7, '2026-03-05', 'downgrade', 'basic', 18), ev(3, 7, '2026-03-05', 'cancel', null, 0)]).result, [])
})

test('a user with no downgrade is excluded', () => {
  const result = run([ev(1, 8, '2026-01-01', 'start', 'premium', 80), ev(2, 8, '2026-02-01', 'cancel', null, 0), ev(3, 8, '2026-03-05', 'start', 'basic', 18)])
  assert.deepEqual(result.result, [])
  checkFrames(result)
})

test('rejects a cancel with a plan, a duplicate event_id and an impossible date', () => {
  assert.throws(() => parseInput(JSON.stringify({ subscription_events: [ev(1, 1, '2026-01-01', 'cancel', 'basic', 0)] })))
  assert.throws(() => parseInput(JSON.stringify({ subscription_events: [ev(1, 1, '2026-01-01', 'start', 'basic', 9), ev(1, 2, '2026-01-02', 'start', 'basic', 9)] })))
  assert.throws(() => parseInput(JSON.stringify({ subscription_events: [ev(1, 1, '2026-02-30', 'start', 'basic', 9)] })))
})
