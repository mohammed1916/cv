import { TrackedSet, hashmapView } from '../../components/shared/hashmapModel.js'

const SALES = ['sales_id', 'name', 'salary', 'commission_rate', 'hire_date']
const COMPANIES = ['com_id', 'name', 'city']
const ORDERS = ['order_id', 'order_date', 'com_id', 'sales_id', 'amount']
const isDate = v => typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(Date.parse(`${v}T00:00:00Z`)) && new Date(`${v}T00:00:00Z`).toISOString().slice(0, 10) === v

export function parseInput(text) {
  const input = JSON.parse(text)
  const need = (ok, message) => { if (!ok) throw new Error(message) }
  need(input && typeof input === 'object' && !Array.isArray(input), 'Use a JSON object.')
  const tables = [['sales', 'SalesPerson', SALES, 'sales_id'], ['companies', 'Company', COMPANIES, 'com_id'], ['orders', 'Orders', ORDERS, 'order_id']]
  for (const [key, label, columns, primary] of tables) {
    need(Array.isArray(input[key]) && input[key].length <= 60, `${label} must contain at most 60 rows.`)
    for (const row of input[key]) {
      need(row && typeof row === 'object' && columns.every(c => c in row), `${label} requires columns ${columns.join(', ')}.`)
      for (const c of columns) {
        const v = row[c]
        const ok = ['name', 'city'].includes(c) ? typeof v === 'string' && v.length >= 1 && v.length <= 60 : c.endsWith('date') ? isDate(v) : Number.isSafeInteger(v) && Math.abs(v) <= 1000000
        need(ok, `Invalid ${label}.${c} value.`)
      }
    }
    need(new Set(input[key].map(r => r[primary])).size === input[key].length, `${label}.${primary} must be unique.`)
  }
  const people = new Set(input.sales.map(r => r.sales_id)), businesses = new Set(input.companies.map(r => r.com_id))
  need(input.orders.every(r => people.has(r.sales_id) && businesses.has(r.com_id)), 'Orders must reference existing salespeople and companies.')
  need(input.sales.every(r => r.salary >= 0 && r.commission_rate >= 0 && r.commission_rate <= 100) && input.orders.every(r => r.amount >= 0), 'Salary and amounts must be nonnegative; commission rates must be 0-100.')
  return input
}

export function buildTrace(input) {
  const { sales, companies, orders } = input
  const red = new TrackedSet('RED company ids', { keyLabel: 'company' })
  const excluded = new TrackedSet('excluded salespeople', { keyLabel: 'salesperson' })
  const frames = []
  const kept = []
  const snap = (phase, message, activeLine, extra) => frames.push({ index: -1, metrics: {}, ...extra, ...hashmapView(red, excluded), message, phase, activeLine })
  const salesSeq = sales.map(s => `${s.name} (#${s.sales_id})`)
  snap('start', 'Three tables are involved. First find the RED company ids, then the salespeople who sold to them, and keep everyone else, including people with no orders at all.', 1, { sequence: salesSeq })
  const companySeq = companies.map(c => `${c.name} #${c.com_id}`)
  const cMarks = {}
  companies.forEach((c, i) => {
    const isRed = c.name === 'RED'
    if (isRed) red.add(c.com_id)
    cMarks[i] = isRed ? 'RED' : 'other'
    snap('inspect', isRed ? `Company #${c.com_id} is named RED: remember its id.` : `Company #${c.com_id} (${c.name}) is not RED: ignore it.`, 2, { sequence: companySeq, index: i, marks: { ...cMarks }, metrics: { redCompanies: red.size } })
  })
  const orderSeq = orders.map(o => `order ${o.order_id}: sales #${o.sales_id} to company #${o.com_id}`)
  const oMarks = {}
  orders.forEach((o, i) => {
    const hit = red.has(o.com_id)
    if (hit) excluded.add(o.sales_id)
    oMarks[i] = hit ? 'RED order' : 'other'
    snap('inspect', hit ? `Order ${o.order_id} went to RED company #${o.com_id}, so salesperson #${o.sales_id} is excluded.` : `Order ${o.order_id} is for company #${o.com_id}, which is not RED. It excludes nobody.`, 3, { sequence: orderSeq, index: i, marks: { ...oMarks }, metrics: { excludedPeople: excluded.size } })
  })
  const sMarks = {}
  sales.forEach((s, i) => {
    const out = excluded.has(s.sales_id)
    if (!out) kept.push({ name: s.name })
    sMarks[i] = out ? 'excluded' : 'keep'
    snap('update', out ? `${s.name} (#${s.sales_id}) is in the excluded set, so skip them.` : `${s.name} (#${s.sales_id}) is not excluded${orders.some(o => o.sales_id === s.sales_id) ? ' (only non-RED orders)' : ' (no orders at all)'}: keep.`, 5,
      { sequence: salesSeq, index: i, marks: { ...sMarks }, resultRecords: { label: 'Result so far', columns: ['name'], rows: kept.map(r => ({ ...r })) }, metrics: { salesperson: s.sales_id, keep: !out } })
  })
  const result = kept.map(r => ({ ...r }))
  frames.push({ sequence: salesSeq, index: -1, marks: { ...sMarks }, metrics: { keptPeople: result.length }, ...hashmapView(red, excluded), resultRecords: { label: 'Result', columns: ['name'], rows: result }, result, message: `${result.length} salespe${result.length === 1 ? "rson" : "ople"} never sold to RED.`, phase: 'done', activeLine: 6 })
  return { input, result, frames }
}

export const phases = [
  {
    "id": "start",
    "label": "Set up",
    "description": "Find salespeople who have never handled an order for company RED."
  },
  {
    "id": "inspect",
    "label": "Decide",
    "description": "Collect IDs of companies named RED, then collect salespeople attached to those orders. Preserve every salesperson outside that exclusion set, including people with no orders at all."
  },
  {
    "id": "update",
    "label": "Record progress",
    "description": "Collect IDs of companies named RED, then collect salespeople attached to those orders. Preserve every salesperson outside that exclusion set, including people with no orders at all."
  },
  {
    "id": "done",
    "label": "Return",
    "description": "Find salespeople who have never handled an order for company RED."
  }
]
export const code = [
  'red = ids of companies named RED',
  'for each company: add its id if the name is RED',
  'for each order to a RED company: excluded.add(sales_id)',
  'for each salesperson:',
  '    if sales_id not in excluded: keep the name',
  'return kept names',
].map((text, i) => ({ line: i + 1, text }))

export const python = "def noRedOrders(sales, companies, orders):\n    red = {row['com_id'] for row in companies if row['name'] == 'RED'}\n    excluded = {row['sales_id'] for row in orders if row['com_id'] in red}\n    answer = []\n    for row in sales:\n        if row['sales_id'] not in excluded:  # step: exclude\n            answer.append({'name': row['name']})\n    return answer  # step: return"
