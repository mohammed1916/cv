// Procedural emulation of a SQL filter: one pass over Customer rows, keeping
// each row whose referee_id is NULL or differs from the target referee.
// SQL's `referee_id != X` is NULL for NULL rows, so the IS NULL branch is explicit.

export const phases = [
  { id: 'init', label: 'Start', description: 'Scan the Customer table, keeping rows where referee_id is NULL or not the target.' },
  { id: 'check_referee', label: 'Read referee_id', description: 'Read the current row and its referee_id value.' },
  { id: 'check_value', label: 'Test predicate', description: 'Evaluate IS NULL, then the inequality with the target referee.' },
  { id: 'include', label: 'Include', description: 'The predicate is true, so the row is part of the result.' },
  { id: 'exclude', label: 'Exclude', description: 'The predicate is false because the referee equals the target.' },
  { id: 'done', label: 'Complete', description: 'Every row was tested; return the names that passed.' },
]

// Input is JSON: {"refereeId": number, "customers": [{id, name, referee_id}]}.
// Constraints checked here are the ones this visual relies on. Official constraints
// were not verified against a local statement copy (unverified).
export function parseInput(text) {
  let parsed
  try {
    parsed = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Input must be JSON: {"refereeId": number, "customers": [...]}.')
  }
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error('Input must be a JSON object.')
  if (typeof parsed.refereeId !== 'number' || !Number.isInteger(parsed.refereeId)) throw new Error('refereeId must be an integer.')
  if (!Array.isArray(parsed.customers)) throw new Error('customers must be an array.')
  const ids = new Set()
  parsed.customers.forEach((c, i) => {
    if (!c || typeof c !== 'object' || Array.isArray(c)) throw new Error(`customers[${i}] must be an object.`)
    if (!Number.isInteger(c.id)) throw new Error(`customers[${i}].id must be an integer.`)
    if (ids.has(c.id)) throw new Error(`customers[${i}].id ${c.id} is repeated; ids must be unique.`)
    ids.add(c.id)
    if (typeof c.name !== 'string') throw new Error(`customers[${i}].name must be a string.`)
    if (c.referee_id !== null && !Number.isInteger(c.referee_id)) throw new Error(`customers[${i}].referee_id must be an integer or null.`)
  })
  return { refereeId: parsed.refereeId, customers: parsed.customers.map(c => ({ id: c.id, name: c.name, referee_id: c.referee_id })) }
}

export function buildTrace({ refereeId, customers }) {
  const frames = []
  const result = []
  const included = []
  const statuses = customers.map(() => 'pending')
  const push = fields => frames.push({
    ...fields,
    refereeId,
    statuses: [...statuses],
    included: [...included],
    result: [...result],
  })

  push({ phase: 'init', index: -1, activeLine: 1, why: 'A filter needs one test per row, and the row must be read before its predicate can be decided. Each row is visited once.', message: `Scan ${customers.length} Customer rows for referee_id IS NULL or ≠ ${refereeId}.` })

  customers.forEach((customer, index) => {
    const ref = customer.referee_id
    const refText = ref === null ? 'NULL' : String(ref)
    statuses[index] = 'current'
    push({ phase: 'check_referee', index, activeLine: 2, why: 'The predicate depends on referee_id, so the current row\'s referee_id is read before any test is made.', message: `Row ${index + 1} "${customer.name}": referee_id = ${refText}.` })

    if (ref === null) {
      push({ phase: 'check_value', index, activeLine: 3, why: 'SQL never compares NULL with a value, so the IS NULL clause has to be tested on its own. A NULL referee keeps the row.', message: `"${customer.name}": referee_id IS NULL, so the first clause is true.` })
      statuses[index] = 'include'
      included.push(customer.name)
      result.push(customer.name)
      push({ phase: 'include', index, activeLine: 3, why: 'The predicate is true, so this row joins the result before the scan moves to the next row.', message: `Include "${customer.name}".` })
    } else if (ref !== refereeId) {
      push({ phase: 'check_value', index, activeLine: 3, why: 'The inequality test is only meaningful for a known referee, so the row is compared with the target.', compare: { left: { label: 'referee_id', value: ref }, right: { label: 'target', value: refereeId }, op: '≠', verdict: 'Different, so the predicate is true.' }, message: `"${customer.name}": ${ref} ≠ ${refereeId}, so the predicate is true.` })
      statuses[index] = 'include'
      included.push(customer.name)
      result.push(customer.name)
      push({ phase: 'include', index, activeLine: 3, why: 'The predicate is true, so this row joins the result before the scan moves to the next row.', message: `Include "${customer.name}".` })
    } else {
      push({ phase: 'check_value', index, activeLine: 3, why: 'The referee equals the target, so the inequality is false and the row fails the filter.', compare: { left: { label: 'referee_id', value: ref }, right: { label: 'target', value: refereeId }, op: '=', verdict: 'Equal, so the row is excluded.' }, message: `"${customer.name}": ${ref} = ${refereeId}, so the predicate is false.` })
      statuses[index] = 'exclude'
      push({ phase: 'exclude', index, activeLine: 3, why: 'The predicate is false, so nothing is added and the scan moves to the next row.', message: `Exclude "${customer.name}".` })
    }
  })

  push({ phase: 'done', index: -1, activeLine: 1, why: 'The scan has reached the last row, so the loop stops here. The names kept along the way are the answer.', message: `Done. ${result.length} customers are not referred by ${refereeId}.` })
  return { input: { refereeId, customers }, result: [...result], frames }
}

export const code = [
  'SELECT name',
  'FROM Customer',
  'WHERE referee_id IS NULL',
  '   OR referee_id <> :target_referee;',
]

export const python = `def find_customers_not_referred_by(customers, referee_id):
    result = []
    for customer in customers:
        ref = customer["referee_id"]
        if ref is None or ref != referee_id:
            result.append(customer["name"])
    return result`

// Pseudocode line -> Python line for each line a frame highlights.
export const pythonLineMap = { 1: 3, 2: 4, 3: 5 }
