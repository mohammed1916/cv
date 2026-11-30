// Reading used here (the local statement is not in the cache, so this is a self-stated model): one table with a fixed
// number of columns. Insert appends a row and returns its id, ids count up from 1 and are never reused. Delete removes a
// row by id. Select returns one cell of a row by id, or an empty string when that row is gone.
export function parseInput(text) {
  const input = JSON.parse(text)
  if (!input || typeof input !== 'object' || Array.isArray(input)) throw new Error('Use an object with columns and ops.')
  const { columns, ops } = input
  if (!Number.isInteger(columns) || columns < 1 || columns > 4) throw new Error('columns is an integer from 1 to 4.')
  if (!Array.isArray(ops) || ops.length < 1 || ops.length > 12) throw new Error('ops lists 1 to 12 operations.')
  for (const op of ops) {
    if (!Array.isArray(op)) throw new Error('Each operation is a list.')
    const [kind, ...args] = op
    if (kind === 'insert') {
      if (args.length !== 1 || !Array.isArray(args[0]) || args[0].length !== columns || args[0].some(v => typeof v !== 'string')) throw new Error(`insert needs one row of ${columns} strings.`)
    } else if (kind === 'delete') {
      if (args.length !== 1 || !Number.isInteger(args[0]) || args[0] < 1) throw new Error('delete needs a row id from 1.')
    } else if (kind === 'select') {
      if (args.length !== 2 || !Number.isInteger(args[0]) || args[0] < 1 || !Number.isInteger(args[1]) || args[1] < 1 || args[1] > columns) throw new Error(`select needs a row id and a column from 1 to ${columns}.`)
    } else throw new Error('Operation names are insert, delete and select.')
  }
  return { columns, ops }
}

// Walks the operations one at a time. The table keeps every row ever inserted, with a flag for deleted ones.
export function buildTrace({ columns, ops }) {
  const rows = []
  let lastId = 0
  const outputs = []
  const frames = []
  const snap = extra => ({ rows: rows.map(r => ({ id: r.id, cells: r.cells.slice(), deleted: r.deleted })), lastId, columns, opIndex: null, output: null, compare: null, why: null, ...extra })
  frames.push(snap({ pythonLine: PY('self.rows = {}'), phase: 'start', activeLine: L('start with an empty table'), message: `The table has ${columns} column${columns === 1 ? '' : 's'} and no rows yet.` }))

  ops.forEach((op, index) => {
    const [kind, ...args] = op
    if (kind === 'insert') {
      lastId += 1
      rows.push({ id: lastId, cells: args[0].slice(), deleted: false })
      frames.push(snap({ opIndex: index, pythonLine: PY('self.rows[self.next_id] = list(row)'), phase: 'insert', activeLine: L('add the row under the next id'), output: lastId,
        message: `Insert a row. It receives id ${lastId}, the next id in sequence.`, why: 'Ids only count up, so an id never refers to two different rows.' }))
    } else if (kind === 'delete') {
      const [id] = args
      const row = rows.find(r => r.id === id)
      const exists = row && !row.deleted
      if (exists) row.deleted = true
      frames.push(snap({ opIndex: index, pythonLine: PY('del self.rows[row_id]'), phase: 'delete', activeLine: L('is marked removed'),
        compare: { left: { label: 'Row id', value: id }, right: { label: 'Largest id so far', value: lastId }, op: id <= lastId ? '<=' : '>', verdict: exists ? 'The row is present, so it is removed.' : 'No live row has this id, so nothing changes.' },
        message: exists ? `Remove row ${id}.` : `Row ${id} is already gone, so nothing changes.`,
        why: 'Removing a row leaves its id unused, so later selects on that id return an empty string.' }))
    } else {
      const [id, col] = args
      const row = rows.find(r => r.id === id)
      const value = row && !row.deleted ? row.cells[col - 1] : ''
      outputs.push(value)
      frames.push(snap({ opIndex: index, pythonLine: PY('return self.rows.get(row_id, [""] * self.columns)[col - 1]'), phase: 'select', activeLine: L('return the cell, or an empty string'), output: value, selected: [id, col],
        compare: { left: { label: 'Row id', value: id }, right: { label: 'Largest id so far', value: lastId }, op: id <= lastId ? '<=' : '>', verdict: value === '' ? 'The row is gone, so the answer is empty.' : `Column ${col} of row ${id} is returned.` },
        message: value === '' ? `Select from row ${id} returns an empty string.` : `Select column ${col} of row ${id}. The value is ${value}.`,
        why: 'Each select reads the current state, so earlier deletes are already applied.' }))
    }
  })

  frames.push(snap({ pythonLine: PY('return self.rows.get'), phase: 'done', activeLine: L('return every select output in order'), message: `All ${ops.length} operations ran. There were ${outputs.length} select results.` }))
  return { input: { columns, ops }, result: outputs, frames }
}

export const code = `answer each select in order on one table
  start with an empty table: rows = none, next_id = 0
  for each operation
    insert: next_id += 1 and add the row under the next id
    delete: a live row with that id is marked removed
    select: return the cell, or an empty string if the row is gone
  return every select output in order`.split('\n').map((text, index) => ({ line: index + 1, text }))

const L = s => {
  const index = code.findIndex(c => c.text.includes(s))
  if (index < 0) throw new Error(`Missing pseudocode line: ${s}`)
  return index + 1
}

export const python = `class Table:
    def __init__(self, columns):
        self.columns = columns
        self.rows = {}
        self.next_id = 0
    def insert(self, row):
        self.next_id += 1
        self.rows[self.next_id] = list(row)
        return self.next_id
    def delete(self, row_id):
        if row_id in self.rows:
            del self.rows[row_id]
    def select(self, row_id, col):
        return self.rows.get(row_id, [""] * self.columns)[col - 1]
`

const PY = s => {
  const index = python.split('\n').findIndex(line => line.includes(s))
  if (index < 0) throw new Error(`Missing python line: ${s}`)
  return index + 1
}
