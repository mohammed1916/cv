// Teaching model for the churn-risk rule. The SQL, pandas code, sample rows and wording were written for this visualizer.
// The official statement is not reproduced here. Plan names and amounts in the sample are invented.
const SQL = `WITH ranked AS (
  SELECT event_id, user_id, event_date, event_type, plan_name, monthly_amount,
    ROW_NUMBER() OVER (
      PARTITION BY user_id
      ORDER BY event_date DESC, event_id DESC
    ) AS rn
  FROM subscription_events
),
latest AS (
  SELECT user_id, event_type, plan_name, monthly_amount, event_date
  FROM ranked
  WHERE rn = 1
),
history AS (
  SELECT user_id,
    MAX(monthly_amount) AS historical_max,
    MIN(event_date) AS first_event_date,
    MAX(event_date) AS last_event_date,
    MAX(CASE WHEN event_type = 'downgrade' THEN 1 ELSE 0 END) AS has_downgrade
  FROM subscription_events
  GROUP BY user_id
)
SELECT l.user_id, l.plan_name AS current_plan,
  l.monthly_amount AS current_monthly_amount,
  h.historical_max,
  DATEDIFF(h.last_event_date, h.first_event_date) AS days_as_subscriber
FROM latest AS l
JOIN history AS h ON h.user_id = l.user_id
WHERE l.event_type <> 'cancel'
  AND h.has_downgrade = 1
  AND l.monthly_amount < 0.5 * h.historical_max
  AND DATEDIFF(h.last_event_date, h.first_event_date) >= 60
ORDER BY days_as_subscriber DESC, l.user_id ASC`

export const code = SQL.split('\n').map((text, index) => ({ line: index + 1, text }))

export const python = `import pandas as pd

def churn_risk_customers(subscription_events):
    events = subscription_events.copy()
    events["event_date"] = pd.to_datetime(events["event_date"])
    newest_first = events.sort_values(["user_id", "event_date", "event_id"], ascending=[True, False, False])
    latest = newest_first.drop_duplicates(subset="user_id", keep="first")
    history = events.groupby("user_id").agg(
        historical_max=("monthly_amount", "max"),
        first_event_date=("event_date", "min"),
        last_event_date=("event_date", "max"),
        has_downgrade=("event_type", lambda s: (s == "downgrade").any()),
    ).reset_index()
    merged = latest.merge(history, on="user_id")
    merged["days_as_subscriber"] = (merged["last_event_date"] - merged["first_event_date"]).dt.days
    keep = (
        (merged["event_type"] != "cancel")
        & merged["has_downgrade"]
        & (2 * merged["monthly_amount"] < merged["historical_max"])
        & (merged["days_as_subscriber"] >= 60)
    )
    result = merged.loc[keep, ["user_id", "plan_name", "monthly_amount", "historical_max", "days_as_subscriber"]]
    result = result.rename(columns={"plan_name": "current_plan", "monthly_amount": "current_monthly_amount"})
    result = result.sort_values(["days_as_subscriber", "user_id"], ascending=[False, True])
    return result`

export const phases = [
  { id: 'filter', label: 'Read events', description: 'Read the subscription event log. No row is dropped yet.' },
  { id: 'latest', label: 'Latest event', description: 'Pick each user\'s newest event: event_date descending, then event_id descending.' },
  { id: 'history', label: 'History', description: 'Gather the historical maximum, first and last event dates, and whether a downgrade ever happened.' },
  { id: 'rules', label: 'Apply rules', description: 'Test the four rules: not cancelled, a downgrade, under half the peak, and at least 60 days.' },
  { id: 'output', label: 'Output', description: 'Report the qualifying users, ordered by days as subscriber (descending), then user id.' },
]

const pythonLines = python.split('\n')

function lineOf(lines, fragment) {
  const index = lines.findIndex(text => text.includes(fragment))
  if (index < 0) throw new Error(`No line contains "${fragment}"`)
  return index + 1
}
const L = fragment => lineOf(code.map(entry => entry.text), fragment)
const P = fragment => lineOf(pythonLines, fragment)

const DATE = /^\d{4}-\d{2}-\d{2}$/
const TYPES = ['start', 'upgrade', 'downgrade', 'cancel']
const PLANS = ['basic', 'standard', 'premium']
const EVENT_COLUMNS = ['event_id', 'user_id', 'event_date', 'event_type', 'plan_name', 'monthly_amount']
const LATEST_COLUMNS = ['user_id', 'event_id', 'event_date', 'event_type', 'plan_name', 'monthly_amount']
const HISTORY_COLUMNS = ['user_id', 'historical_max', 'first_event_date', 'last_event_date', 'days_as_subscriber']
const RULE_COLUMNS = ['user_id', 'not_cancel', 'has_downgrade', 'under_half_max', 'at_least_60_days', 'qualifies']
const OUTPUT_COLUMNS = ['user_id', 'current_plan', 'current_monthly_amount', 'historical_max', 'days_as_subscriber']

function dayNumber(text) {
  if (typeof text !== 'string' || !DATE.test(text)) throw new Error(`Dates use YYYY-MM-DD: ${text}`)
  const [year, month, day] = text.split('-').map(Number)
  const ms = Date.UTC(year, month - 1, day)
  const check = new Date(ms)
  if (check.getUTCFullYear() !== year || check.getUTCMonth() !== month - 1 || check.getUTCDate() !== day) {
    throw new Error(`Not a real calendar date: ${text}`)
  }
  return ms / 86400000
}

// Latest event: later date wins; on the same date the higher event_id wins.
function isNewer(a, b) {
  const da = dayNumber(a.event_date)
  const db = dayNumber(b.event_date)
  return da !== db ? da > db : a.event_id > b.event_id
}

export function parseInput(text) {
  const input = JSON.parse(text)
  if (!input || typeof input !== 'object' || Array.isArray(input)) throw new Error('Use an object with subscription_events.')
  const events = input.subscription_events
  if (!Array.isArray(events) || events.length < 1 || events.length > 30) throw new Error('subscription_events is a list of 1 to 30 rows.')
  const seen = new Set()
  const rows = events.map(row => {
    if (!Number.isInteger(row.event_id) || row.event_id < 1) throw new Error('event_id is a positive integer.')
    if (seen.has(row.event_id)) throw new Error('event_id is unique.')
    seen.add(row.event_id)
    if (!Number.isInteger(row.user_id) || row.user_id < 1) throw new Error('user_id is a positive integer.')
    dayNumber(row.event_date)
    if (!TYPES.includes(row.event_type)) throw new Error('event_type is start, upgrade, downgrade or cancel.')
    if (row.event_type === 'cancel') {
      if (row.plan_name !== null || row.monthly_amount !== 0) throw new Error('A cancel has plan_name null and monthly_amount 0.')
    } else {
      if (!PLANS.includes(row.plan_name)) throw new Error('plan_name is basic, standard or premium.')
      if (typeof row.monthly_amount !== 'number' || !(row.monthly_amount > 0)) throw new Error('monthly_amount is a positive number.')
    }
    return { event_id: row.event_id, user_id: row.user_id, event_date: row.event_date, event_type: row.event_type, plan_name: row.plan_name, monthly_amount: row.monthly_amount }
  })
  return { subscription_events: rows }
}

export function buildTrace({ subscription_events: events }) {
  const frames = []
  const add = (phase, sqlFragment, pythonFragment, message, columns, rows) => frames.push({
    phase, activeLine: L(sqlFragment), pythonLine: P(pythonFragment), message,
    table: { columns, rows: rows.map(row => ({ ...row })) },
  })
  const pick = (row, columns) => Object.fromEntries(columns.map(column => [column, row[column]]))
  const users = [...new Set(events.map(event => event.user_id))].sort((a, b) => a - b)

  add('filter', 'WITH ranked', 'events = subscription_events.copy()',
    `Read ${events.length} event rows for ${users.length} users. Rules are applied later, so nothing is dropped yet.`,
    EVENT_COLUMNS, events.map(event => pick(event, EVENT_COLUMNS)))

  const latest = new Map()
  for (const user of users) {
    const own = events.filter(event => event.user_id === user)
    const last = own.reduce((best, event) => (isNewer(event, best) ? event : best))
    latest.set(user, last)
    const sameDay = own.filter(event => event.event_date === last.event_date).length > 1
    add('latest', 'ROW_NUMBER()', 'newest_first = events.sort_values',
      `User ${user}: latest event is ${last.event_id} (${last.event_type}, ${last.event_date}).${sameDay ? ' Same-day events: the higher event_id wins.' : ''}`,
      LATEST_COLUMNS, [...latest].map(([id, event]) => ({ user_id: id, ...pick(event, LATEST_COLUMNS.slice(1)) })))
  }

  const history = new Map()
  for (const user of users) {
    const own = events.filter(event => event.user_id === user)
    const first = own.reduce((best, event) => (dayNumber(event.event_date) < dayNumber(best.event_date) ? event : best))
    const last = own.reduce((best, event) => (dayNumber(event.event_date) > dayNumber(best.event_date) ? event : best))
    const summary = {
      user_id: user,
      historical_max: Math.max(...own.map(event => event.monthly_amount)),
      first_event_date: first.event_date,
      last_event_date: last.event_date,
      days_as_subscriber: dayNumber(last.event_date) - dayNumber(first.event_date),
      has_downgrade: own.some(event => event.event_type === 'downgrade'),
    }
    history.set(user, summary)
    add('history', 'GROUP BY user_id', 'history = events.groupby',
      `User ${user}: peak ${summary.historical_max} across all events, ${summary.days_as_subscriber} days from first to last event, ${summary.has_downgrade ? 'has' : 'has no'} downgrade.`,
      HISTORY_COLUMNS, [...history.values()].map(entry => pick(entry, HISTORY_COLUMNS)))
  }

  const yn = flag => (flag ? 'yes' : 'no')
  const checked = []
  const qualifying = []
  for (const user of users) {
    const current = latest.get(user)
    const summary = history.get(user)
    const notCancel = current.event_type !== 'cancel'
    const under = 2 * current.monthly_amount < summary.historical_max
    const long = summary.days_as_subscriber >= 60
    const qualifies = notCancel && summary.has_downgrade && under && long
    const row = {
      user_id: user, not_cancel: yn(notCancel), has_downgrade: yn(summary.has_downgrade),
      under_half_max: yn(under), at_least_60_days: yn(long), qualifies: yn(qualifies),
    }
    checked.push(row)
    if (qualifies) qualifying.push({
      user_id: user, current_plan: current.plan_name, current_monthly_amount: current.monthly_amount,
      historical_max: summary.historical_max, days_as_subscriber: summary.days_as_subscriber,
    })
    let reason
    if (!notCancel) reason = 'the latest event is a cancel'
    else if (!summary.has_downgrade) reason = 'there is no downgrade'
    else if (!under) reason = `twice the current ${current.monthly_amount} is not below the peak ${summary.historical_max}`
    else if (!long) reason = `${summary.days_as_subscriber} days is under 60`
    add('rules', 'WHERE l.event_type', 'keep = (',
      `User ${user}: ${qualifies ? 'meets all four rules.' : `excluded because ${reason}.`}`,
      RULE_COLUMNS, checked)
  }

  const result = [...qualifying].sort((a, b) => b.days_as_subscriber - a.days_as_subscriber || a.user_id - b.user_id)
  add('output', 'ORDER BY days_as_subscriber', 'result = result.sort_values',
    `${result.length} user${result.length === 1 ? '' : 's'} meet the churn-risk rule, ordered by days as subscriber.`,
    OUTPUT_COLUMNS, result)

  return { input: { subscription_events: events }, result, frames }
}
