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

export const sql = `SELECT DATE_FORMAT(trans_date, '%Y-%m') AS month,
       country,
       COUNT(*) AS trans_count,
       SUM(CASE WHEN state = 'approved' THEN 1 ELSE 0 END) AS approved_count,
       SUM(amount) AS trans_total_amount,
       SUM(CASE WHEN state = 'approved' THEN amount ELSE 0 END) AS approved_total_amount
FROM Transactions
GROUP BY month, country
ORDER BY month, country IS NULL, country`
const sqlLines = sql.split('\n')
export const code = sqlLines.map((text, index) => ({ line: index + 1, text }))
export const python = `import pandas as pd

def monthly_transactions(transactions):
    tx = transactions.assign(month=transactions["trans_date"].str[:7])
    tx["approved"] = tx["state"] == "approved"
    tx["approved_amount"] = tx["amount"].where(tx["approved"], 0)
    grouped = tx.groupby(["month", "country"], dropna=False).agg(
        trans_count=("id", "size"),
        approved_count=("approved", "sum"),
        trans_total_amount=("amount", "sum"),
        approved_total_amount=("approved_amount", "sum"),
    ).reset_index()
    return grouped.sort_values(["month", "country"], na_position="last")`
const pyLines = python.split('\n')
const L = text => lineOf(sqlLines, text)
const P = text => lineOf(pyLines, text)
const frameAt = (phase, sqlText, pyText, message, columns, rows, why = message, compare = null) => ({ phase, activeLine: L(sqlText), pythonLine: P(pyText), why, compare, message, columns, rows: snap(rows) })

export const phases = [
  { id: 'load', label: 'Load', description: 'Read the transaction rows.' },
  { id: 'month', label: 'Month', description: 'Label each row with its year and month.' },
  { id: 'group', label: 'Group', description: 'Group by month and country, NULL country included.' },
  { id: 'order', label: 'Order', description: 'Sort by month, then country with NULL last.' },
  { id: 'done', label: 'Result', description: 'Output the monthly summary.' },
]
export const inputLabel = 'JSON object with a transactions table'
export const complexity = 'Linear in the transaction rows, plus sorting the month and country groups.'
const COLS = ['id', 'country', 'state', 'amount', 'trans_date']
const SAMPLE = { transactions: [
  { id: 1, country: 'US', state: 'approved', amount: 1100, trans_date: '2018-12-11' },
  { id: 2, country: 'US', state: 'declined', amount: 2300, trans_date: '2018-12-14' },
  { id: 3, country: 'US', state: 'approved', amount: 1700, trans_date: '2019-01-04' },
  { id: 4, country: 'DE', state: 'approved', amount: 2600, trans_date: '2019-01-09' },
  { id: 5, country: null, state: 'approved', amount: 450, trans_date: '2019-01-12' },
  { id: 6, country: 'DE', state: 'declined', amount: 400, trans_date: '2019-01-15' },
] }
export const examples = [{ label: 'Teaching sample', input: JSON.stringify(SAMPLE) }, { label: 'Single approved transaction', input: '{"transactions":[{"id":1,"country":"US","state":"approved","amount":1200,"trans_date":"2019-02-10"}]}' }, { label: 'Only declined rows', input: '{"transactions":[{"id":1,"country":"FR","state":"declined","amount":300,"trans_date":"2019-03-01"},{"id":2,"country":"FR","state":"declined","amount":700,"trans_date":"2019-03-02"}]}' }, { label: 'Missing country across a month boundary', input: '{"transactions":[{"id":1,"country":null,"state":"approved","amount":50,"trans_date":"2019-05-30"},{"id":2,"country":"US","state":"approved","amount":90,"trans_date":"2019-05-31"}]}' }, { label: 'Long run: 30 transactions', input: '{"transactions":[{"id":1,"country":"FR","state":"approved","amount":1425,"trans_date":"2019-04-18"},{"id":2,"country":"US","state":"declined","amount":2953,"trans_date":"2019-03-29"},{"id":3,"country":"FR","state":"declined","amount":423,"trans_date":"2019-02-09"},{"id":4,"country":"US","state":"approved","amount":801,"trans_date":"2019-02-15"},{"id":5,"country":"US","state":"approved","amount":2579,"trans_date":"2019-01-14"},{"id":6,"country":"DE","state":"approved","amount":369,"trans_date":"2019-04-17"},{"id":7,"country":"FR","state":"approved","amount":2735,"trans_date":"2019-01-16"},{"id":8,"country":"DE","state":"declined","amount":2375,"trans_date":"2019-02-05"},{"id":9,"country":null,"state":"declined","amount":1882,"trans_date":"2019-01-26"},{"id":10,"country":"US","state":"declined","amount":1874,"trans_date":"2019-01-01"},{"id":11,"country":"US","state":"declined","amount":2532,"trans_date":"2019-01-28"},{"id":12,"country":"US","state":"declined","amount":2975,"trans_date":"2019-02-24"},{"id":13,"country":"US","state":"declined","amount":1995,"trans_date":"2019-02-02"},{"id":14,"country":"FR","state":"declined","amount":1771,"trans_date":"2019-04-27"},{"id":15,"country":"FR","state":"declined","amount":1293,"trans_date":"2019-04-19"},{"id":16,"country":null,"state":"declined","amount":2728,"trans_date":"2019-01-25"},{"id":17,"country":"US","state":"approved","amount":1188,"trans_date":"2019-03-08"},{"id":18,"country":"US","state":"approved","amount":2327,"trans_date":"2019-01-29"},{"id":19,"country":"US","state":"declined","amount":2780,"trans_date":"2019-03-09"},{"id":20,"country":"DE","state":"approved","amount":1393,"trans_date":"2019-03-20"},{"id":21,"country":"DE","state":"approved","amount":682,"trans_date":"2019-03-12"},{"id":22,"country":"US","state":"declined","amount":304,"trans_date":"2019-02-22"},{"id":23,"country":"US","state":"declined","amount":1626,"trans_date":"2019-01-13"},{"id":24,"country":"DE","state":"approved","amount":366,"trans_date":"2019-04-22"},{"id":25,"country":"DE","state":"approved","amount":308,"trans_date":"2019-02-18"},{"id":26,"country":"US","state":"approved","amount":766,"trans_date":"2019-04-02"},{"id":27,"country":"DE","state":"declined","amount":2756,"trans_date":"2019-04-19"},{"id":28,"country":null,"state":"declined","amount":1351,"trans_date":"2019-04-26"},{"id":29,"country":"FR","state":"approved","amount":166,"trans_date":"2019-03-05"},{"id":30,"country":null,"state":"declined","amount":2007,"trans_date":"2019-04-17"}]}' }]

export function parseInput(text) {
  const input = parseJsonObject(text)
  const rows = requireRows(input, 'transactions', COLS, 30)
  rows.forEach((row, index) => {
    if (!['approved', 'declined'].includes(row.state)) throw new Error(`transactions row ${index + 1} state must be approved or declined.`)
  })
  return input
}

export function buildTrace(input) {
  const transactions = input.transactions
  const frames = [frameAt('load', 'FROM Transactions', 'def monthly_transactions', `Load ${transactions.length} transactions.`, COLS, transactions, `Idea: we label every transaction with its month, group by month and country, then count and sum each group. Here we read all ${transactions.length} transaction rows as they are.`)]
  const withMonth = transactions.map(row => ({ ...row, month: row.trans_date.slice(0, 7) }))
  frames.push(frameAt('month', "DATE_FORMAT(trans_date", 'tx = transactions.assign', 'Each row gets its year and month.', ['id', 'month', 'country', 'state', 'amount'], withMonth.map(({ trans_date, ...rest }) => rest), `The first seven characters of trans_date give the month. For row ${withMonth[0]?.id ?? '-'}, ${withMonth[0]?.trans_date ?? '-'} becomes ${withMonth[0]?.month ?? '-'}.`))
  const groups = new Map()
  for (const row of withMonth) {
    const key = JSON.stringify([row.month, row.country])
    const group = groups.get(key) || { month: row.month, country: row.country, trans_count: 0, approved_count: 0, trans_total_amount: 0, approved_total_amount: 0 }
    group.trans_count += 1
    group.trans_total_amount += row.amount
    if (row.state === 'approved') {
      group.approved_count += 1
      group.approved_total_amount += row.amount
    }
    groups.set(key, group)
  }
  const grouped = [...groups.values()]
  frames.push(frameAt('group', 'GROUP BY month, country', 'grouped = tx.groupby', `${grouped.length} month and country groups, NULL country included.`, ['month', 'country', 'trans_count', 'approved_count', 'trans_total_amount', 'approved_total_amount'], grouped, `Rows with the same (month, country) pair share one counter. A row adds to trans_count always, and adds to approved_count and approved_total_amount only when its state is approved. This gives ${grouped.length} groups.`))
  const result = [...grouped].sort((a, b) => {
    if (a.month !== b.month) return a.month < b.month ? -1 : 1
    if (a.country === null || b.country === null) return (a.country === null) - (b.country === null)
    return a.country < b.country ? -1 : a.country > b.country ? 1 : 0
  })
  frames.push(frameAt('order', 'ORDER BY month, country IS NULL', 'sort_values(["month", "country"]', 'Sort by month; a NULL country sorts after the named countries.', ['month', 'country', 'trans_count', 'approved_count', 'trans_total_amount', 'approved_total_amount'], result, `Groups are ordered by month first. Inside one month, a named country comes before a NULL country, and named countries sort alphabetically.`, result.length > 1 ? { left: { label: 'Month of first group', value: result[0].month }, right: { label: 'Month of second group', value: result[1].month }, op: result[0].month <= result[1].month ? '<=' : '>', verdict: result[0].month <= result[1].month ? 'Already in month order.' : 'Out of order, so the groups are moved.' } : null))
  frames.push(frameAt('done', 'SELECT DATE_FORMAT', 'return grouped', 'Output the monthly summary rows.', ['month', 'country', 'trans_count', 'approved_count', 'trans_total_amount', 'approved_total_amount'], result, `Every group is now sorted and complete, so the ${result.length} rows are the answer.`))
  return { input, result, frames }
}
