// SQL problem (MySQL-style). The solution is a LEFT JOIN from Customers to Orders
// followed by WHERE o.id IS NULL, so it keeps customers that have no matching order.
// The trace walks the customers one by one and shows the join result for each.

export const phases = [
  { id: 'load', label: 'Read Customers', description: 'FROM Customers: the left side of the join is every customer row.' },
  { id: 'join', label: 'Left join', description: 'ON c.id = o.customerId: attach matching orders, or an empty order side when none match.' },
  { id: 'filter', label: 'Keep NULL side', description: 'WHERE o.id IS NULL keeps only the customers whose order side is empty.' },
  { id: 'done', label: 'Select names', description: 'SELECT c.name lists the kept customers.' },
]

function requireInteger(value, label) {
  if (!Number.isInteger(value)) throw new Error(`${label} must be an integer.`)
}

function requireUnique(rows, key, label) {
  const seen = new Set()
  for (const row of rows) {
    if (seen.has(row[key])) throw new Error(`${label} ${key} ${row[key]} appears more than once.`)
    seen.add(row[key])
  }
}

// Input is JSON: { "customers": [{ id, name }], "orders": [{ id, customerId }] }.
// Official constraints (unverified here): customer ids and order ids are unique integers.
export function parseInput(text) {
  let value
  try {
    value = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Input must be JSON with "customers" and "orders" arrays.')
  }
  if (!value || !Array.isArray(value.customers) || !Array.isArray(value.orders)) {
    throw new Error('Input needs "customers" and "orders" arrays.')
  }
  const customers = value.customers.map(row => {
    requireInteger(row.id, 'Customer id')
    if (typeof row.name !== 'string') throw new Error('Customer name must be a string.')
    return { id: row.id, name: row.name }
  })
  const orders = value.orders.map(row => {
    requireInteger(row.id, 'Order id')
    requireInteger(row.customerId, 'Order customerId')
    return { id: row.id, customerId: row.customerId }
  })
  requireUnique(customers, 'id', 'Customer')
  requireUnique(orders, 'id', 'Order')
  return { customers, orders }
}

export function buildTrace(input) {
  const frames = []
  const statuses = input.customers.map(() => 'pending')
  const kept = []
  const orderCounts = input.customers.map(c => input.orders.filter(o => o.customerId === c.id).length)

  // Every frame copies the rows, so seeking backwards never shows later state.
  const snapshot = fields => frames.push({
    ...fields,
    rows: input.customers.map((c, i) => ({ id: c.id, name: c.name, orderCount: orderCounts[i], status: statuses[i] })),
    kept: [...kept],
  })

  snapshot({
    phase: 'load', current: -1, matchedOrderIds: [], activeLine: 3, compare: null,
    why: `We check each customer and repeat until every customer has been checked. The FROM Customers table gives the left side of the join: all ${input.customers.length} customers.`,
    message: `FROM Customers: ${input.customers.length} customers on the left side of the join.`,
  })

  input.customers.forEach((customer, i) => {
    const matched = input.orders.filter(o => o.customerId === customer.id).map(o => o.id)
    statuses[i] = 'checking'
    snapshot({
      phase: 'join', current: i, matchedOrderIds: matched, activeLine: 5,
      why: matched.length
        ? `${customer.name} (id ${customer.id}) has ${matched.length} order${matched.length === 1 ? '' : 's'} with customerId ${customer.id}, so the join attaches them and this customer stays out of the result.`
        : `No order has customerId ${customer.id}, so the LEFT JOIN keeps ${customer.name} with an empty order side (NULL).`,
      compare: { left: { label: 'Matching orders', value: matched.length }, right: { label: 'Needed to match', value: 1 }, op: '<', verdict: matched.length === 0 ? 'No match, so the order side is NULL.' : 'At least one match, so the join keeps an order.' },
      message: matched.length
        ? `${customer.name} (id ${customer.id}) matches order ${matched.join(', ')}.`
        : `${customer.name} (id ${customer.id}) has no matching order, so the order side is NULL.`,
    })
    if (matched.length === 0) {
      statuses[i] = 'kept'
      kept.push(customer.name)
    } else {
      statuses[i] = 'excluded'
    }
    snapshot({
      phase: 'filter', current: i, matchedOrderIds: matched, activeLine: 6, compare: null,
      why: matched.length === 0
        ? `The WHERE clause keeps rows whose order id is NULL. ${customer.name} has no order id, so ${customer.name} is kept.`
        : `The WHERE clause keeps rows whose order id is NULL. ${customer.name} has an order id, so ${customer.name} is dropped.`,
      message: matched.length === 0
        ? `WHERE o.id IS NULL is true: keep ${customer.name}.`
        : `WHERE o.id IS NULL is false: ${customer.name} is excluded.`,
    })
  })

  snapshot({
    phase: 'done', current: -1, matchedOrderIds: [], activeLine: 2, compare: null,
    why: `The loop stops here because all ${input.customers.length} customers have been checked. The SELECT keeps the ${kept.length} name${kept.length === 1 ? '' : 's'} that never had an order.`,
    message: `Done. ${kept.length} customer${kept.length === 1 ? '' : 's'} never order.`,
  })
  return { input, result: [...kept], frames }
}

// The SQL shown in the code panel. Comment line 1 is valid SQL for sqlite as well.
export const code = [
  '-- Customers Who Never Order (MySQL)',
  'SELECT c.name AS Customers',
  'FROM Customers AS c',
  'LEFT JOIN Orders AS o',
  '    ON c.id = o.customerId',
  'WHERE o.id IS NULL;',
]

export const python = `def customers_who_never_order(customers, orders):
    ordered_ids = {order["customerId"] for order in orders}
    result = []
    for customer in customers:
        matched = customer["id"] in ordered_ids
        if not matched:
            result.append(customer["name"])
    return result`

// SQL line -> Python line. Python uses a set of ordered customer ids for the same anti-join.
export const pythonLineMap = { 1: 1, 2: 7, 3: 4, 4: 2, 5: 5, 6: 6 }
