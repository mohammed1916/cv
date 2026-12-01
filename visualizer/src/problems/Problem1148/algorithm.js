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

export const sql = `SELECT DISTINCT author_id AS id
FROM Views
WHERE author_id = viewer_id
ORDER BY id`
const sqlLines = sql.split('\n')
export const code = sqlLines.map((text, index) => ({ line: index + 1, text }))
export const python = `import pandas as pd

def article_views_i(views):
    own = views[views["author_id"] == views["viewer_id"]]
    ids = own[["author_id"]].drop_duplicates()
    ids = ids.rename(columns={"author_id": "id"})
    return ids.sort_values("id")`
const pyLines = python.split('\n')
const L = text => lineOf(sqlLines, text)
const P = text => lineOf(pyLines, text)
const frameAt = (phase, sqlText, pyText, message, columns, rows) => ({ phase, activeLine: L(sqlText), pythonLine: P(pyText), message, columns, rows: snap(rows) })

export const phases = [
  { id: 'load', label: 'Load', description: 'Read the view rows.' },
  { id: 'filter', label: 'Filter', description: 'Keep views where the author is the viewer.' },
  { id: 'distinct', label: 'Distinct', description: 'Keep one id per author.' },
  { id: 'order', label: 'Order', description: 'Sort the ids ascending.' },
  { id: 'done', label: 'Result', description: 'Output the ids.' },
]
export const inputLabel = 'JSON object with a views table'
export const complexity = 'Linear in the view rows, plus sorting the distinct author ids.'
const COLS = ['article_id', 'author_id', 'viewer_id', 'view_date']
const SAMPLE = { views: [
  { article_id: 11, author_id: 4, viewer_id: 9, view_date: '2019-08-01' },
  { article_id: 12, author_id: 8, viewer_id: 8, view_date: '2019-08-01' },
  { article_id: 12, author_id: 8, viewer_id: 6, view_date: '2019-08-02' },
  { article_id: 11, author_id: 4, viewer_id: 4, view_date: '2019-08-03' },
  { article_id: 13, author_id: 2, viewer_id: 2, view_date: '2019-08-03' },
  { article_id: 14, author_id: 2, viewer_id: 6, view_date: '2019-08-04' },
] }
export const examples = [{ label: 'Teaching sample', input: JSON.stringify(SAMPLE) }, { label: 'No self views gives an empty result', input: '{"views":[{"article_id":1,"author_id":2,"viewer_id":3,"view_date":"2020-01-01"}]}' }, { label: 'Single self view', input: '{"views":[{"article_id":5,"author_id":9,"viewer_id":9,"view_date":"2020-02-10"}]}' }, { label: 'Authors listed in id order', input: '{"views":[{"article_id":10,"author_id":7,"viewer_id":7,"view_date":"2020-03-01"},{"article_id":11,"author_id":3,"viewer_id":3,"view_date":"2020-03-01"},{"article_id":12,"author_id":7,"viewer_id":7,"view_date":"2020-03-02"},{"article_id":13,"author_id":3,"viewer_id":4,"view_date":"2020-03-03"}]}' }, { label: 'Long run: 20 views', input: '{"views":[{"article_id":13,"author_id":6,"viewer_id":4,"view_date":"2020-01-24"},{"article_id":7,"author_id":6,"viewer_id":7,"view_date":"2020-01-14"},{"article_id":14,"author_id":3,"viewer_id":3,"view_date":"2020-01-18"},{"article_id":16,"author_id":3,"viewer_id":1,"view_date":"2020-01-02"},{"article_id":8,"author_id":8,"viewer_id":6,"view_date":"2020-01-10"},{"article_id":10,"author_id":7,"viewer_id":5,"view_date":"2020-01-17"},{"article_id":10,"author_id":2,"viewer_id":6,"view_date":"2020-01-02"},{"article_id":17,"author_id":1,"viewer_id":6,"view_date":"2020-01-20"},{"article_id":15,"author_id":8,"viewer_id":2,"view_date":"2020-01-17"},{"article_id":3,"author_id":5,"viewer_id":3,"view_date":"2020-01-16"},{"article_id":3,"author_id":7,"viewer_id":4,"view_date":"2020-01-04"},{"article_id":8,"author_id":3,"viewer_id":8,"view_date":"2020-01-18"},{"article_id":4,"author_id":2,"viewer_id":5,"view_date":"2020-01-23"},{"article_id":13,"author_id":7,"viewer_id":2,"view_date":"2020-01-21"},{"article_id":12,"author_id":8,"viewer_id":2,"view_date":"2020-01-28"},{"article_id":10,"author_id":2,"viewer_id":3,"view_date":"2020-01-13"},{"article_id":14,"author_id":4,"viewer_id":7,"view_date":"2020-01-04"},{"article_id":10,"author_id":4,"viewer_id":6,"view_date":"2020-01-20"},{"article_id":20,"author_id":4,"viewer_id":3,"view_date":"2020-01-17"},{"article_id":11,"author_id":2,"viewer_id":3,"view_date":"2020-01-01"}]}' }]

export function parseInput(text) {
  const input = parseJsonObject(text)
  requireRows(input, 'views', COLS, 20)
  return input
}

export function buildTrace(input) {
  const views = input.views
  const frames = [{ ...frameAt('load', 'FROM Views', 'def article_views_i', `Load ${views.length} view rows.`, COLS, views),
    why: `We read every view row and test each one on its own. The table has ${views.length} rows, and the question is only about rows where the author and the viewer are the same person.` }]
  const own = views.filter(row => row.author_id === row.viewer_id)
  frames.push({ ...frameAt('filter', 'WHERE author_id = viewer_id', 'own = views', `${own.length} views were made by the author themself.`, COLS, own),
    why: `For each row the WHERE test compares author_id with viewer_id. ${own.length} of the ${views.length} rows pass, and the others are dropped because a reader other than the author saw them.`,
    compare: { left: { label: 'Self views', value: own.length }, right: { label: 'All views', value: views.length }, op: '<=', verdict: 'Only the rows that pass the test continue to the next step.' } })
  const ids = [...new Set(own.map(row => row.author_id))].map(id => ({ id }))
  frames.push({ ...frameAt('distinct', 'SELECT DISTINCT author_id', 'ids = own', 'Keep one row for each author.', ['id'], ids),
    why: `An author with several self views would appear several times. DISTINCT keeps one row per author id, leaving ${ids.length} author${ids.length === 1 ? '' : 's'}.` })
  const result = [...ids].sort((a, b) => a.id - b.id)
  frames.push({ ...frameAt('order', 'ORDER BY id', 'return ids', 'Sort the ids ascending.', ['id'], result),
    why: `ORDER BY puts the author ids in ascending order, so the answer is stable and easy to read. The smallest id here is ${result.length ? result[0].id : 'none'}.` })
  // The loop-free query ends here: there is no break or backtrack, so this frame reports the final output.
  frames.push({ ...frameAt('done', 'SELECT DISTINCT author_id', 'return ids.sort_values("id")', 'Output the author ids.', ['id'], result),
    why: `The query stops here because every clause has run. The ${result.length} ids left are the answer, and nothing more is filtered.` })
  return { input, result, frames }
}
