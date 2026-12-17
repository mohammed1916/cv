import { TrackedSet, hashmapView } from '../../components/shared/hashmapModel.js'

export function parseInput(text) {
  const input = JSON.parse(text)
  const need = (ok, message) => { if (!ok) throw new Error(message) }
  need(input && typeof input === 'object' && !Array.isArray(input), 'Use a JSON object.')
  need(Array.isArray(input.tree) && input.tree.length >= 1 && input.tree.length <= 60, 'Tree must contain 1 to 60 rows.')
  for (const row of input.tree) {
    need(row && typeof row === 'object' && 'id' in row && 'p_id' in row, 'Tree needs id and p_id.')
    need(Number.isSafeInteger(row.id) && row.id >= 1 && row.id <= 1000000, 'id must be a positive integer.')
    need(row.p_id === null || (Number.isSafeInteger(row.p_id) && row.p_id >= 1 && row.p_id <= 1000000), 'p_id must be null or a positive integer.')
  }
  need(new Set(input.tree.map(r => r.id)).size === input.tree.length, 'Tree ids must be unique.')
  need(input.tree.filter(r => r.p_id === null).length === 1, 'Supply one tree with exactly one root.')
  const map = new Map(input.tree.map(r => [r.id, r.p_id]))
  for (const row of input.tree) {
    const seen = new Set()
    let cur = row.id
    while (cur !== null) { need(map.has(cur) && !seen.has(cur), 'Parent links must form one valid acyclic tree.'); seen.add(cur); cur = map.get(cur) }
  }
  return input
}

export function buildTrace(input) {
  const rows = input.tree
  const sequence = rows.map(r => `${r.id} ← ${r.p_id === null ? 'NULL' : r.p_id}`)
  const parents = new TrackedSet('ids that are a parent', { keyLabel: 'node' })
  const frames = []
  const marks = {}
  const typed = []
  const frame = (phase, message, activeLine, extra = {}) => frames.push({
    sequence, index: -1, marks: { ...marks }, metrics: {}, ...hashmapView(parents),
    table: typed.map(t => [t.id, t.rule, t.type]), tableHeaders: ['Node', 'Deciding rule', 'Type'], tableCaption: 'Classified nodes', ...extra, message, phase, activeLine,
  })
  frame('start', 'Each cell reads node ← parent. A node is Root when its parent is NULL, Inner when some other row names it as a parent, and Leaf otherwise.', 1)
  rows.forEach((r, i) => {
    if (r.p_id !== null) parents.add(r.p_id)
    marks[i] = r.p_id === null ? 'root row' : `parent ${r.p_id}`
    frame('inspect', r.p_id === null ? `Row ${r.id} has no parent, so it contributes nothing to the parent set.` : `Row ${r.id} names ${r.p_id} as its parent: ${r.p_id} has a child, so it is not a Leaf.`, 2, { index: i, metrics: { parentsFound: parents.size } })
  })
  const result = []
  rows.forEach((r, i) => {
    const type = r.p_id === null ? 'Root' : parents.has(r.id) ? 'Inner' : 'Leaf'
    const rule = r.p_id === null ? 'p_id is NULL' : type === 'Inner' ? 'appears as a parent' : 'never a parent'
    typed.push({ id: r.id, rule, type })
    result.push({ id: r.id, type })
    marks[i] = type
    frame('update', `${r.id}: ${rule}, so it is ${type}.${r.p_id === null ? ' Root takes priority even when it has no children.' : ''}`, type === 'Root' ? 4 : 5, {
      index: i, resultRecords: { label: 'Result so far', columns: ['id', 'type'], rows: result.map(x => ({ ...x })) }, metrics: { node: r.id, type },
    })
  })
  frames.push({ sequence, index: -1, marks: { ...marks }, metrics: { nodes: rows.length }, ...hashmapView(parents), resultRecords: { label: 'Result', columns: ['id', 'type'], rows: result }, result, message: `All ${rows.length} nodes classified.`, phase: 'done', activeLine: 6 })
  return { input, result, frames }
}

export const phases = [
  {
    "id": "start",
    "label": "Set up",
    "description": "Classify each tree record as Root Inner or Leaf."
  },
  {
    "id": "inspect",
    "label": "Decide",
    "description": "A null parent identifies the root before any other rule. Nonroot nodes appearing as another record parent are inner nodes; the remaining nodes are leaves."
  },
  {
    "id": "update",
    "label": "Record progress",
    "description": "A null parent identifies the root before any other rule. Nonroot nodes appearing as another record parent are inner nodes; the remaining nodes are leaves."
  },
  {
    "id": "done",
    "label": "Return",
    "description": "Classify each tree record as Root Inner or Leaf."
  }
]
export const code = [
  'parents = empty set',
  'for each row with p_id not NULL: parents.add(p_id)',
  'for each row:',
  '    if p_id is NULL: type = Root',
  '    elif id in parents: type = Inner else: Leaf',
  'return every id with its type',
].map((text, i) => ({ line: i + 1, text }))

export const python = "def treeNodeTypes(tree):\n    parents = {row['p_id'] for row in tree if row['p_id'] is not None}\n    answer = []\n    for row in tree:\n        kind = 'Root' if row['p_id'] is None else 'Inner' if row['id'] in parents else 'Leaf'  # step: classify\n        answer.append({'id': row['id'], 'type': kind})\n    return answer  # step: return"
