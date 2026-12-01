// Knowledge-derived SQL walkthrough. The sample tables are invented for this visualization.
export const sql = `SELECT b.book_id, b.name
FROM Books b
LEFT JOIN Orders o ON o.book_id = b.book_id
  AND o.dispatch_date > '2018-06-23' AND o.dispatch_date <= '2019-06-23'
WHERE b.available_from <= '2019-05-23'
GROUP BY b.book_id, b.name
HAVING COALESCE(SUM(o.quantity), 0) < 10
ORDER BY b.book_id`

export const code = sql.split('\n').map((text, index) => ({ line: index + 1, text }))
const SQL = key => {
  const index = code.findIndex(line => line.text.includes(key))
  if (index < 0) throw new Error(`Missing SQL line: ${key}`)
  return index + 1
}

export const python = `def unpopular(books, orders):
    window = orders[(orders["dispatch_date"] > "2018-06-23") & (orders["dispatch_date"] <= "2019-06-23")]
    sold = window.groupby("book_id")["quantity"].sum()
    books = books[books["available_from"] <= "2019-05-23"].copy()
    books["sold"] = books["book_id"].map(sold).fillna(0)
    kept = books[books["sold"] < 10]
    return kept[["book_id", "name"]].to_dict("records")`
const PY_LINES = python.split('\n')
const PY = key => {
  const index = PY_LINES.findIndex(line => line.includes(key))
  if (index < 0) throw new Error(`Missing Python line: ${key}`)
  return index + 1
}

const frame = (phase, sqlKey, pyKey, message, columns, rows, extra = {}) => ({
  phase, activeLine: SQL(sqlKey), pythonLine: PY(pyKey), message, columns, rows: rows.map(row => ({ ...row })), ...extra,
})

export const phases = [
  { id: 'load', label: 'Load', description: 'Read the books.' },
  { id: 'window', label: 'Window', description: 'Add the copies dispatched in the year before the reference date.' },
  { id: 'filter', label: 'Filter', description: 'Check availability and the sales limit.' },
  { id: 'done', label: 'Result', description: 'Output the books that pass both checks.' },
]

export const inputLabel = 'Object with Books and Orders tables'
export const complexity = 'O(b + o) with one pass over the orders for the window total. The visualizer caps each table at 12 rows.'
export const examples = [{
  label: 'Sample',
  input: '{"Books":[{"book_id":1,"name":"Atlas","available_from":"2018-01-01"},{"book_id":2,"name":"Blue Notes","available_from":"2019-05-01"},{"book_id":3,"name":"Cedar","available_from":"2019-06-20"},{"book_id":4,"name":"Dune Path","available_from":"2017-03-01"},{"book_id":5,"name":"Clay Pot","available_from":"2018-02-02"}],"Orders":[{"order_id":1,"book_id":1,"quantity":4,"dispatch_date":"2018-08-01"},{"order_id":2,"book_id":1,"quantity":5,"dispatch_date":"2019-02-14"},{"order_id":3,"book_id":2,"quantity":3,"dispatch_date":"2019-01-03"},{"order_id":4,"book_id":4,"quantity":12,"dispatch_date":"2019-05-02"},{"order_id":5,"book_id":4,"quantity":1,"dispatch_date":"2018-06-20"},{"order_id":6,"book_id":3,"quantity":2,"dispatch_date":"2019-06-01"}]}',
}, {
  label: 'Single book, one small order',
  input: '{"Books":[{"book_id":1,"name":"Solo","available_from":"2019-01-01"}],"Orders":[{"order_id":1,"book_id":1,"quantity":1,"dispatch_date":"2019-01-02"}]}',
}, {
  label: 'Exactly ten sold is excluded',
  input: '{"Books":[{"book_id":7,"name":"Ten Sold","available_from":"2018-01-01"},{"book_id":8,"name":"Nine Sold","available_from":"2018-01-01"}],"Orders":[{"order_id":2,"book_id":7,"quantity":10,"dispatch_date":"2019-01-01"},{"order_id":3,"book_id":8,"quantity":9,"dispatch_date":"2019-01-01"}]}',
}, {
  label: 'Window and availability edges are inclusive',
  input: '{"Books":[{"book_id":9,"name":"Edge Dates","available_from":"2019-05-23"},{"book_id":10,"name":"Too Late","available_from":"2019-05-24"}],"Orders":[{"order_id":4,"book_id":9,"quantity":2,"dispatch_date":"2019-06-23"},{"order_id":5,"book_id":10,"quantity":1,"dispatch_date":"2019-06-01"}]}',
}, {
  label: 'Long run: 6 books, 12 orders',
  input: '{"Books":[{"book_id":1,"name":"Book 1","available_from":"2019-04-14"},{"book_id":2,"name":"Book 2","available_from":"2019-03-16"},{"book_id":3,"name":"Book 3","available_from":"2019-04-10"},{"book_id":4,"name":"Book 4","available_from":"2019-03-16"},{"book_id":5,"name":"Book 5","available_from":"2019-02-16"},{"book_id":6,"name":"Book 6","available_from":"2019-01-16"}],"Orders":[{"order_id":1,"book_id":6,"quantity":5,"dispatch_date":"2018-02-14"},{"order_id":2,"book_id":6,"quantity":2,"dispatch_date":"2018-04-11"},{"order_id":3,"book_id":5,"quantity":3,"dispatch_date":"2017-06-17"},{"order_id":4,"book_id":2,"quantity":9,"dispatch_date":"2018-08-11"},{"order_id":5,"book_id":6,"quantity":9,"dispatch_date":"2017-05-14"},{"order_id":6,"book_id":5,"quantity":8,"dispatch_date":"2018-06-13"},{"order_id":7,"book_id":3,"quantity":8,"dispatch_date":"2018-08-15"},{"order_id":8,"book_id":4,"quantity":9,"dispatch_date":"2019-03-12"},{"order_id":9,"book_id":4,"quantity":9,"dispatch_date":"2017-09-12"},{"order_id":10,"book_id":2,"quantity":7,"dispatch_date":"2017-09-18"},{"order_id":11,"book_id":1,"quantity":5,"dispatch_date":"2018-03-10"},{"order_id":12,"book_id":3,"quantity":6,"dispatch_date":"2019-04-14"}]}',
}]

function tableRows(input, name, columns) {
  const rows = input[name]
  if (!Array.isArray(rows) || rows.length < 1 || rows.length > 12) throw new Error(`${name} needs 1 to 12 rows.`)
  for (const row of rows) {
    if (!row || typeof row !== 'object' || columns.some(column => !(column in row))) throw new Error(`${name} rows need ${columns.join(', ')}.`)
  }
  return rows.map(row => Object.fromEntries(columns.map(column => [column, row[column]])))
}

export function parseInput(text) {
  const input = JSON.parse(text)
  if (!input || typeof input !== 'object' || Array.isArray(input)) throw new Error('Use an object with Books and Orders tables.')
  return {
    Books: tableRows(input, 'Books', ['book_id', 'name', 'available_from']),
    Orders: tableRows(input, 'Orders', ['book_id', 'quantity', 'dispatch_date']),
  }
}

// Reading used here: the reference date is 2019-06-23, the sales window is the year after 2018-06-23 up to and including the reference date,
// and "available for at least one month" means available_from is on or before 2019-05-23.
const WINDOW_START = '2018-06-23'
const WINDOW_END = '2019-06-23'
const AVAILABLE_BY = '2019-05-23'

export function buildTrace(input) {
  const { Books, Orders } = input
  const frames = []
  frames.push(frame('load', 'FROM Books b', 'def ', 'Read the books.', ['book_id', 'name', 'available_from'], Books, {
    why: `We check each of the ${Books.length} books in turn: count its copies sold in the window, then keep it only if it passes both checks. The loop stops after the last book, and the kept books are returned in id order.`,
  }))

  const inWindow = Orders.filter(order => order.dispatch_date > WINDOW_START && order.dispatch_date <= WINDOW_END)
  const rows = []
  const result = []
  for (const book of Books) {
    const sold = inWindow.filter(order => order.book_id === book.book_id).reduce((total, order) => total + order.quantity, 0)
    rows.push({ book_id: book.book_id, name: book.name, available_from: book.available_from, sold_in_window: sold })
    frames.push(frame('window', 'AND o.dispatch_date', 'window =', `Book ${book.book_id} sold ${sold} copies in the window.`, ['book_id', 'name', 'sold_in_window'], rows, {
      why: `Only orders dispatched after ${WINDOW_START} and up to ${WINDOW_END} count. Book ${book.book_id} has ${sold} copies in that range, and orders outside it are ignored.`,
    }))

    const available = book.available_from <= AVAILABLE_BY
    const ok = available && sold < 10
    rows[rows.length - 1].kept = ok ? 'yes' : 'no'
    if (ok) result.push({ book_id: book.book_id, name: book.name })
    const reason = !available ? 'is not available for a month' : sold < 10 ? 'passes the sales limit' : 'sold ten or more copies'
    frames.push(frame('filter', 'WHERE b.available_from', 'books = books', `Book ${book.book_id} ${reason}.`, ['book_id', 'name', 'sold_in_window', 'kept'], rows, {
      why: `Book ${book.book_id} was available from ${book.available_from}, ${available ? `which is on or before ${AVAILABLE_BY}, so the availability check passes` : `which is after ${AVAILABLE_BY}, so it is dropped whatever it sold`}. Its ${sold} sales are then compared with the limit of 10.`,
      compare: { left: { label: 'Copies sold in window', value: sold }, right: { label: 'Sales limit', value: 10 }, op: sold < 10 ? '<' : '>=', verdict: sold < 10 ? 'Under the limit.' : 'At or over the limit, so it is excluded.' },
    }))
  }
  result.sort((a, b) => a.book_id - b.book_id)
  frames.push(frame('done', 'ORDER BY', 'return', `Return ${result.length} book${result.length === 1 ? '' : 's'}.`, ['book_id', 'name'], result, {
    why: `The loop stops here because every book has been checked. The ${result.length} book${result.length === 1 ? '' : 's'} that passed both checks are returned.`,
  }))
  return { input, result, frames }
}
