// Knowledge-derived teaching model. The sample tables are invented for this visualization.
export function snap(rows) {
  return rows.map(row => ({ ...row }))
}

export function lineOf(lines, text) {
  const index = lines.findIndex(line => line.includes(text))
  if (index < 0) throw new Error(`Missing code line for: ${text}`)
  return index + 1
}

export function parseJsonObject(text) {
  const input = JSON.parse(text)
  if (!input || typeof input !== 'object' || Array.isArray(input)) throw new Error('Use a JSON object whose keys name the tables.')
  return input
}

export function requireRows(input, name, columns, maxRows = 12) {
  const rows = input[name]
  if (!Array.isArray(rows) || rows.length > maxRows) throw new Error(`${name} must be a list of at most ${maxRows} rows.`)
  rows.forEach((row, index) => {
    if (!row || typeof row !== 'object' || Array.isArray(row)) throw new Error(`${name} row ${index + 1} must be an object.`)
    columns.forEach(column => { if (!(column in row)) throw new Error(`${name} row ${index + 1} needs ${column}.`) })
  })
  return rows
}

export const sql = `SELECT COALESCE(
  ROUND(COUNT(DISTINCT session_id) / NULLIF(COUNT(DISTINCT user_id), 0), 2),
  0) AS average_sessions_per_user
FROM Activity
WHERE activity_date BETWEEN '2019-06-28' AND '2019-07-27'`
const sqlLines = sql.split('\n')
export const code = sqlLines.map((text, index) => ({ line: index + 1, text }))
export const python = `import pandas as pd

def sessions_per_user(activity):
    window = activity[(activity["activity_date"] >= "2019-06-28") & (activity["activity_date"] <= "2019-07-27")]
    sessions = window["session_id"].nunique()
    users = window["user_id"].nunique()
    average = round(sessions / users, 2) if users else 0
    return pd.DataFrame({"average_sessions_per_user": [average]})`
const pyLines = python.split('\n')
const L = text => lineOf(sqlLines, text)
const P = text => lineOf(pyLines, text)
const frameAt = (phase, sqlText, pyText, message, columns, rows, why = '', compare = null) => ({ phase, activeLine: L(sqlText), pythonLine: P(pyText), message, why, compare, columns, rows: snap(rows) })

export const phases = [
  { id: 'load', label: 'Load', description: 'Read the activity rows.' },
  { id: 'window', label: 'Window', description: 'Keep the 30 days ending 2019-07-27.' },
  { id: 'sessions', label: 'Sessions', description: 'Count distinct sessions.' },
  { id: 'users', label: 'Users', description: 'Count distinct users.' },
  { id: 'divide', label: 'Divide', description: 'Divide sessions by users, or use zero.' },
  { id: 'done', label: 'Result', description: 'Output the rounded average.' },
]
export const inputLabel = 'JSON object with an activity table'
export const complexity = 'Linear in the activity rows; the distinct counts use one pass each.'
const COLS = ['user_id', 'session_id', 'activity_date', 'activity_type']
const SAMPLE = { activity: [
  { user_id: 5, session_id: 7, activity_date: '2019-07-18', activity_type: 'open_session' },
  { user_id: 5, session_id: 7, activity_date: '2019-07-18', activity_type: 'scroll_down' },
  { user_id: 5, session_id: 7, activity_date: '2019-07-18', activity_type: 'end_session' },
  { user_id: 6, session_id: 8, activity_date: '2019-07-18', activity_type: 'open_session' },
  { user_id: 6, session_id: 8, activity_date: '2019-07-19', activity_type: 'send_message' },
  { user_id: 7, session_id: 9, activity_date: '2019-07-19', activity_type: 'open_session' },
  { user_id: 7, session_id: 11, activity_date: '2019-07-20', activity_type: 'open_session' },
  { user_id: 7, session_id: 9, activity_date: '2019-06-26', activity_type: 'open_session' },
  { user_id: 8, session_id: 10, activity_date: '2019-06-29', activity_type: 'open_session' },
  { user_id: 8, session_id: 10, activity_date: '2019-07-30', activity_type: 'send_message' },
] }
export const examples = [{ label: 'Teaching sample', input: JSON.stringify(SAMPLE) }, { label: 'Single user and session', input: '{"activity":[{"user_id":1,"session_id":1,"activity_date":"2019-07-01","activity_type":"open_session"}]}' }, { label: 'Average rounds to two decimals', input: '{"activity":[{"user_id":1,"session_id":1,"activity_date":"2019-07-01","activity_type":"open_session"},{"user_id":2,"session_id":2,"activity_date":"2019-07-02","activity_type":"open_session"},{"user_id":3,"session_id":2,"activity_date":"2019-07-03","activity_type":"end_session"}]}' }, { label: 'Boundary days in and out', input: '{"activity":[{"user_id":1,"session_id":1,"activity_date":"2019-06-28","activity_type":"open_session"},{"user_id":1,"session_id":2,"activity_date":"2019-07-27","activity_type":"open_session"},{"user_id":2,"session_id":3,"activity_date":"2019-07-28","activity_type":"open_session"},{"user_id":2,"session_id":4,"activity_date":"2019-06-27","activity_type":"open_session"}]}' }, { label: 'Long run: 20 rows', input: '{"activity":[{"user_id":4,"session_id":11,"activity_date":"2019-07-26","activity_type":"send_message"},{"user_id":6,"session_id":16,"activity_date":"2019-06-29","activity_type":"scroll_down"},{"user_id":6,"session_id":1,"activity_date":"2019-07-15","activity_type":"open_session"},{"user_id":5,"session_id":11,"activity_date":"2019-07-17","activity_type":"send_message"},{"user_id":6,"session_id":9,"activity_date":"2019-07-11","activity_type":"send_message"},{"user_id":6,"session_id":9,"activity_date":"2019-07-30","activity_type":"end_session"},{"user_id":6,"session_id":18,"activity_date":"2019-07-11","activity_type":"send_message"},{"user_id":1,"session_id":13,"activity_date":"2019-06-20","activity_type":"open_session"},{"user_id":5,"session_id":7,"activity_date":"2019-07-27","activity_type":"send_message"},{"user_id":2,"session_id":1,"activity_date":"2019-07-21","activity_type":"end_session"},{"user_id":1,"session_id":8,"activity_date":"2019-07-11","activity_type":"open_session"},{"user_id":3,"session_id":5,"activity_date":"2019-08-04","activity_type":"send_message"},{"user_id":5,"session_id":18,"activity_date":"2019-08-01","activity_type":"scroll_down"},{"user_id":6,"session_id":10,"activity_date":"2019-07-13","activity_type":"open_session"},{"user_id":3,"session_id":19,"activity_date":"2019-06-30","activity_type":"scroll_down"},{"user_id":1,"session_id":12,"activity_date":"2019-07-22","activity_type":"scroll_down"},{"user_id":4,"session_id":2,"activity_date":"2019-06-26","activity_type":"end_session"},{"user_id":6,"session_id":4,"activity_date":"2019-07-29","activity_type":"end_session"},{"user_id":4,"session_id":13,"activity_date":"2019-08-01","activity_type":"open_session"},{"user_id":3,"session_id":2,"activity_date":"2019-07-20","activity_type":"scroll_down"}]}' }]

export function parseInput(text) {
  const input = parseJsonObject(text)
  requireRows(input, 'activity', COLS, 20)
  return input
}

export function buildTrace(input) {
  const activity = input.activity
  const frames = [frameAt('load', 'FROM Activity', 'def sessions_per_user', `Load ${activity.length} activity rows.`, COLS, activity,
    `We check each activity row and repeat until every row is read, then divide distinct sessions by distinct users. ${activity.length} rows are loaded; none is filtered yet.`)]
  const window = activity.filter(row => row.activity_date >= '2019-06-28' && row.activity_date <= '2019-07-27')
  frames.push(frameAt('window', 'WHERE activity_date', 'window = activity', `${window.length} rows are inside the window.`, COLS, window,
    `Each row's date is checked against 2019-06-28 and 2019-07-27. ${window.length} of ${activity.length} rows pass both checks, and only these feed the counts.`,
    { left: { label: 'Rows kept', value: window.length }, right: { label: 'Rows loaded', value: activity.length }, op: '<=', verdict: 'Only rows in the 30-day window are counted.' }))
  const sessionIds = [...new Set(window.map(row => row.session_id))]
  frames.push(frameAt('sessions', 'COUNT(DISTINCT session_id)', 'sessions = window', `${sessionIds.length} distinct sessions.`, ['session_id'], sessionIds.map(session_id => ({ session_id })),
    `The loop reads each window row and keeps a session id only the first time it appears. The loop stops here because every window row has been read, leaving ${sessionIds.length} distinct sessions.`))
  const userIds = [...new Set(window.map(row => row.user_id))]
  frames.push(frameAt('users', 'COUNT(DISTINCT user_id)', 'users = window', `${userIds.length} distinct users.`, ['user_id'], userIds.map(user_id => ({ user_id })),
    `The same pass is repeated for user ids. The loop stops here because every window row has been read, leaving ${userIds.length} distinct users.`))
  const average = userIds.length ? Math.round((100 * sessionIds.length) / userIds.length) / 100 : 0
  frames.push(frameAt('divide', 'ROUND(COUNT', 'average = round', `${sessionIds.length} sessions divided by ${userIds.length} users.`, ['distinct_sessions', 'distinct_users', 'average_sessions_per_user'], [{ distinct_sessions: sessionIds.length, distinct_users: userIds.length, average_sessions_per_user: average }],
    `The user count is checked first: dividing by zero would fail, so an empty window returns zero. Otherwise sessions are divided by users and rounded to two decimals.`,
    { left: { label: 'Distinct users', value: userIds.length }, right: { label: 'Zero', value: 0 }, op: '>', verdict: userIds.length ? 'Users exist, so the division runs.' : 'No users, so the answer is zero.' }))
  const result = [{ average_sessions_per_user: average }]
  frames.push(frameAt('done', 'SELECT COALESCE', 'return pd', 'Output average_sessions_per_user.', ['average_sessions_per_user'], result,
    `The loop stops here because the division has finished. The answer is ${average}, returned as one row.`))
  return { input, result, frames }
}
