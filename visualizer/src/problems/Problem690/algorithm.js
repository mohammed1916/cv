export function parseInput(text) {
  const data = JSON.parse(text)
  const { employees, id } = data ?? {}
  if (!Array.isArray(employees) || employees.length < 1 || employees.length > 2000) throw new Error('employees must hold 1–2,000 records.')
  const ids = new Set()
  for (const record of employees) {
    if (!Array.isArray(record) || record.length !== 3 || !Number.isInteger(record[0]) || !Number.isInteger(record[1]) || !Array.isArray(record[2])) throw new Error('Each employee is [id, importance, [subordinate ids]].')
    if (ids.has(record[0])) throw new Error(`Employee ${record[0]} appears twice.`)
    ids.add(record[0])
  }
  if (!ids.has(id)) throw new Error('The chosen id must be one of the employees.')
  return { employees, id }
}

// Depth-first from the chosen employee: add each importance and visit every direct subordinate.
export function buildTrace({ employees, id }) {
  const byId = new Map(employees.map(([eid, importance, subs]) => [eid, { importance, subs }]))
  const counted = []
  let total = 0
  const frames = [{ phase: 'start', id, counted: [], total, activeLine: L('const byId = new Map'), pythonLine: P('by_id = {'), why: `A walk needs a first employee, so we begin at ${id}, the employee we were asked about.`, message: `Start at employee ${id}.` }]
  const path = []
  const visit = (eid, parent = null) => {
    const { importance, subs } = byId.get(eid)
    total += importance
    counted.push({ id: eid, importance })
    path.push(eid)
    frames.push({ phase: 'visit', id: eid, parent, depth: path.length - 1, path: [...path], importance, subs: [...subs], added: importance, before: total - importance, counted: counted.map(c => ({ ...c })), total, activeLine: L('total += importance'), pythonLine: P('total += importance'), why: `Employee ${eid} contributes their own ${importance}, so the total grows by that amount before we look at their ${subs.length} direct subordinate(s).`, message: `Employee ${eid}: add ${importance}, total ${total}.` })
    for (const sub of subs) visit(sub, eid)
    path.pop()
  }
  visit(id)
  frames.push({ phase: 'done', id: null, counted: counted.map(c => ({ ...c })), total, result: total, activeLine: L('return total'), pythonLine: P('return total'), why: `Every employee in the subtree has been visited once, so the running total ${total} covers the whole subtree and is the answer.`, message: `Total importance: ${total}.` })
  return { input: { employees, id }, result: total, frames }
}

const SOURCE = `function getImportance(employees, id) {
  const byId = new Map(employees.map(([eid, importance, subs]) => [eid, { importance, subs }]))
  let total = 0
  const visit = eid => {
    const { importance, subs } = byId.get(eid)
    total += importance
    for (const sub of subs) visit(sub)
  }
  visit(id)
  return total
}`
export const code = SOURCE.split('\n').map((text, index) => ({ line: index + 1, text }))
const L = s => code.findIndex(c => c.text.includes(s)) + 1

export const python = `def get_importance(employees, id):
    by_id = {eid: (importance, subs) for eid, importance, subs in employees}
    total = 0

    def visit(eid):
        nonlocal total
        importance, subs = by_id[eid]
        total += importance
        for sub in subs:
            visit(sub)

    visit(id)
    return total`
const P = s => python.split('\n').findIndex(t => t.includes(s)) + 1
