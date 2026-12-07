// component_v3 normalizer: loose, data-only input (what playground code, an LLM or a student writes) becomes the
// exact props of a shared component_v2 view. Pure JS, no React.
//
// Result: { ok, name, props, errors, warnings }.
//  - ok=false: the view is NOT drawn. `errors` says why, in plain words, and the renderer shows them, so a bad
//    input is visible in the content rather than a blank card.
//  - warnings: the view is drawn, but something was adjusted or ignored (shown as notes).

import { viewEntry, suggestViewNames } from './catalog.js'
import { SegTree, SEGTREE_MODES } from '../shared/segtreeModel.js'
import { updateChain, queryChain } from '../shared/fenwickModel.js'
import { wgraphState } from '../shared/wgraphModel.js'
import { intervalView } from '../shared/intervalModel.js'
import { WALK_KINDS } from '../shared/treeWalkModel.js'

export const LIMITS = Object.freeze({
  sequence: 200, // values drawn in one IndexedSequence / PointerRail
  grid: 40, // rows and columns for grid views
  nodes: 300,
  heapTree: 31,
  stackq: 24, // items per lane (StackqView)
  hash: 40,
  graph: 24,
  weighted: 14,
  segLeaves: 32,
  trie: 120,
})

class ViewError extends Error {}
const fail = message => { throw new ViewError(message) }
const text = value => (value === null || value === undefined ? 'null' : String(value))
const isPlain = value => value !== null && typeof value === 'object' && !Array.isArray(value)

function list(value, label, { min = 0, max = Infinity } = {}) {
  if (value === undefined || value === null) fail(`${label} is missing`)
  if (!Array.isArray(value)) fail(`${label} must be a list, got ${typeof value}`)
  if (value.length < min) fail(`${label} needs at least ${min} item${min === 1 ? '' : 's'}`)
  if (value.length > max) fail(`${label} has ${value.length} items; at most ${max} can be drawn`)
  return value
}

function int(value, label, min = 0, max = Infinity) {
  const n = typeof value === 'string' && value.trim() !== '' ? Number(value) : value
  if (!Number.isInteger(n)) fail(`${label} must be a whole number, got ${JSON.stringify(value)}`)
  if (n < min || n > max) fail(`${label} is ${n}; it must be from ${min} to ${max === Infinity ? 'the end' : max}`)
  return n
}

// Index into a list of length `length`; fails with the pointer's name so the message is useful.
const at = (value, length, label) => int(value, label, 0, length - 1)

// ── Trees ────────────────────────────────────────────────────────────────────
// Level-order list (null for gaps, like LeetCode) → nested nodes with path ids ('' root, 'L', 'R', …).
function treeFromLevelOrder(values, label, warnings) {
  const vals = list(values, label)
  if (vals.length === 0) return null
  if (vals[0] === null) fail(`${label}: the first entry (the root) is null`)
  if (vals.length > LIMITS.nodes) fail(`${label} has ${vals.length} entries; at most ${LIMITS.nodes} can be drawn`)
  const root = { val: vals[0], left: null, right: null, path: '' }
  const queue = [[root, 0]]
  for (let k = 0; k < queue.length; k++) {
    const [node, i] = queue[k]
    const kids = [[2 * i + 1, 'left', 'L'], [2 * i + 2, 'right', 'R']]
    for (const [j, side, letter] of kids) {
      if (j >= vals.length || vals[j] === null) continue
      const child = { val: vals[j], left: null, right: null, path: node.path + letter }
      node[side] = child
      queue.push([child, j])
    }
  }
  if (vals.some((v, i) => v !== null && i > 0 && !queue.some(([, j]) => j === i))) {
    warnings.push('Some entries have no parent (their parent is null), so they are not drawn.')
  }
  return root
}

// A nested tree from the user ({val, left, right}) gets the same path ids as one built from a level-order list.
function withPaths(node, path = '') {
  if (!node) return null
  if (!isPlain(node)) fail('a tree node must be an object with val, left and right')
  return { val: node.val ?? node.value ?? null, left: withPaths(node.left ?? null, path + 'L'), right: withPaths(node.right ?? null, path + 'R'), path }
}

function fromListNodes(head, label) {
  const seen = new Map()
  const values = []
  let cycleTo = null
  let node = head
  while (node) {
    if (seen.has(node)) { cycleTo = seen.get(node); break }
    seen.set(node, values.length)
    values.push(node.val ?? node.value ?? null)
    node = node.next ?? null
    if (values.length > LIMITS.nodes) fail(`${label} is longer than ${LIMITS.nodes} nodes`)
  }
  return { values, cycleTo }
}

function pathsByValue(root, warnings) {
  const map = new Map()
  const walk = node => {
    if (!node) return
    const key = text(node.val)
    if (map.has(key)) warnings.push(`The value ${key} appears more than once; the tree marks every copy.`)
    map.set(key, [...(map.get(key) ?? []), node.path])
    walk(node.left); walk(node.right)
  }
  walk(root)
  return map
}

// The values a state refers to can be a value or a node path. Values win when they exist in the tree.
function markedIds(list, pathsOf, label, warnings) {
  const out = []
  for (const item of list ?? []) {
    const paths = pathsOf.get(text(item))
    if (!paths) { warnings.push(`${label}: no node has the value ${text(item)}; ignored.`); continue }
    out.push(...paths)
  }
  return out
}

// ── Adapters ─────────────────────────────────────────────────────────────────
const ADAPTERS = {
  IndexedSequence(input, w) {
    const values = list(input.values, 'values', { max: LIMITS.sequence })
    const roles = input.roles ?? {}
    const roleAt = i => (Array.isArray(roles) ? roles[i] : roles[i]) ?? ''
    return {
      label: text(input.label ?? 'Array'),
      length: values.length,
      valueAt: i => values[i],
      active: input.active === undefined || input.active === null ? -1 : int(input.active, 'active', -1, values.length - 1),
      roleAt: i => text(roleAt(i) === '' ? '' : roleAt(i)),
      indexOffset: int(input.indexOffset ?? 0, 'indexOffset', -1e6, 1e6),
    }
  },

  PointerRail(input, w) {
    const values = list(input.values, 'values', { max: LIMITS.sequence })
    const pointers = normalizePointers(input.pointers, values.length, w)
    let range = null
    if (input.range) {
      const [lo, hi] = Array.isArray(input.range) ? input.range : [input.range.start, input.range.end]
      const a = at(lo, values.length, 'range start'), b = at(hi, values.length, 'range end')
      if (a > b) fail(`range [${a}, ${b}] starts after it ends`)
      range = { start: a, end: b }
    }
    const highlight = (input.highlight ?? []).map(i => at(i, values.length, 'highlight'))
    return {
      title: text(input.title ?? 'Pointers'),
      values, pointers, range, highlight,
      marks: (input.marks ?? []).map(m => ({ index: at(m.index, values.length, 'mark'), tone: text(m.tone ?? 'primary') })),
      note: input.note ?? undefined,
      roleAt: null,
    }
  },

  PointerStateBand(input) {
    const step = input.step ?? input
    if (!isPlain(step)) fail('step must be an object such as {left: 0, right: 5}')
    return { step }
  },

  CharacterComparison(input) {
    if (input.leftChar === undefined || input.rightChar === undefined) fail('leftChar and rightChar are required')
    const left = text(input.leftChar), right = text(input.rightChar)
    if (left.length !== 1 || right.length !== 1) fail('leftChar and rightChar must each be one character')
    return {
      leftIndexLabel: text(input.leftIndex ?? ''), leftChar: left,
      leftTag: text(input.leftTag ?? 'Left Pointer'),
      rightIndexLabel: text(input.rightIndex ?? ''), rightChar: right,
      rightTag: text(input.rightTag ?? 'Right Pointer'),
      isMatch: input.isMatch ?? left === right,
      ariaLabel: text(input.title ?? 'Character comparison'),
    }
  },

  CompareStrip(input) {
    const cmp = input.compare ?? input
    const ops = ['<', '<=', '>', '>=', '=', '≠']
    if (!cmp.left || !cmp.right) fail('left and right are required, each as {label, value}')
    if (cmp.op !== undefined && !ops.includes(cmp.op)) fail(`op must be one of ${ops.join(' ')}; got ${JSON.stringify(cmp.op)}`)
    return { compare: { left: cmp.left, right: cmp.right, op: cmp.op ?? '=', verdict: cmp.verdict } }
  },

  AnswerRangeBar(input, warnings) {
    const { min, max, low, high } = input
    for (const [v, name] of [[min, 'min'], [max, 'max'], [low, 'low'], [high, 'high']]) int(v, name, -1e15, 1e15)
    if (!(min <= low && low <= high && high <= max)) fail(`need min ≤ low ≤ high ≤ max; got ${min}, ${low}, ${high}, ${max}`)
    if (input.verdict !== undefined && input.probe === undefined) warnings.push('The verdict is shown only together with a probe value, so this verdict is not displayed.')
    return { title: text(input.title ?? 'Answer search'), min, max, low, high, probe: input.probe ?? null, verdict: input.verdict ?? null }
  },

  FlatIndexBounds(input) {
    const length = input.values ? input.values.length : int(input.length, 'length', 1, 1e6)
    const lo = int(input.lo ?? 0, 'lo', 0, length), hi = int(input.hi ?? length - 1, 'hi', -1, length - 1)
    if (lo > hi + 1) fail(`lo (${lo}) is past hi (${hi})`)
    return { length, lo, hi, mid: input.mid ?? -1, values: input.values ?? [], label: text(input.label ?? 'Flattened search space') }
  },

  PrefixChain(input) {
    const values = list(input.values, 'values', { max: LIMITS.sequence })
    const k = input.query ? int(input.query.k, 'query k', 1, values.length) : null
    return { values, query: k ? { k } : null, title: text(input.title ?? 'Prefix products since the last zero') }
  },

  SubsequencePath(input, w) {
    const values = list(input.values, 'values', { min: 1, max: LIMITS.sequence })
    const indices = list(input.indices, 'indices', { min: 1 }).map(i => at(i, values.length, 'index'))
    for (let i = 1; i < indices.length; i++) if (indices[i] <= indices[i - 1]) fail('indices must increase from left to right')
    const minGap = int(input.minGap ?? 1, 'minGap', 0, 1e6)
    for (let i = 1; i < indices.length; i++) if (indices[i] - indices[i - 1] < minGap) w.push(`The gap between indices ${indices[i - 1]} and ${indices[i]} is below minGap ${minGap}.`)
    return { values, indices, minGap }
  },

  RecordStateTable(input) {
    const columns = list(input.columns, 'columns', { min: 1, max: 12 }).map(text)
    const rows = list(input.rows, 'rows', { max: 200 }).map((row, r) => {
      // The table reads each cell by its column name, so every row becomes an object keyed by column.
      if (isPlain(row)) return Object.fromEntries(columns.map(c => [c, c in row ? row[c] : '']))
      if (!Array.isArray(row)) fail(`row ${r} must be a list or an object`)
      if (row.length !== columns.length) fail(`row ${r} has ${row.length} cells but there are ${columns.length} columns`)
      return Object.fromEntries(columns.map((c, i) => [c, row[i]]))
    })
    return {
      label: text(input.label ?? 'Records'),
      columns, rows,
      activeRow: int(input.activeRow ?? -1, 'activeRow', -1, rows.length - 1),
      rowKey: (_, index) => index,
    }
  },

  FrequencyCountTable(input) {
    const entries = normalizeCounts(input.entries, 'entries')
    return { title: text(input.title ?? 'Counts'), entries, active: input.active ?? null }
  },

  FrequencyComparison(input) {
    const left = isPlain(input.left) ? input.left : fail('left must be an object of counts')
    const right = isPlain(input.right) ? input.right : fail('right must be an object of counts')
    return { leftTitle: text(input.leftTitle ?? 'Need'), rightTitle: text(input.rightTitle ?? 'Have'), left, right }
  },

  StackOperationView(input) {
    const items = list(input.items ?? [], 'items', { max: LIMITS.stackq })
    const popped = (input.popped ?? []).map(p => (isPlain(p) ? { name: text(p.name ?? ''), value: p.value } : { name: '', value: p }))
    return { label: text(input.label ?? 'Stack'), items, popped }
  },

  StackqView(input) {
    const shortcut = ['stack', 'queue', 'deque'].filter(k => input[k] !== undefined)
    const lanes = input.lanes ?? shortcut.map(kind => ({ name: kind, kind, items: input[kind] }))
    if (!lanes.length) fail('give lanes, or a stack, queue or deque list')
    return {
      lanes: lanes.map(lane => {
        const kind = lane.kind ?? 'stack'
        if (!['stack', 'queue', 'deque'].includes(kind)) fail(`lane kind must be stack, queue or deque; got ${kind}`)
        const items = list(lane.items ?? [], `lane ${lane.name ?? ''} items`)
        if (items.length > LIMITS.stackq) fail(`lane ${lane.name ?? kind} holds ${items.length} items; lanes over ${LIMITS.stackq} are not drawn`)
        return {
          name: text(lane.name ?? kind), kind,
          items: items.map((v, i) => ({ id: `${lane.name ?? kind}-${i}`, label: text(v), fresh: false, kept: false })),
          removed: [],
        }
      }),
      ops: [],
    }
  },

  HeapView(input, w) {
    const items = list(input.items ?? [], 'items', { max: LIMITS.heapTree * 2 }).map(text)
    const order = input.order === 'max' ? 'max' : 'min'
    const raw = input.items ?? []
    for (let i = 1; i < raw.length; i++) {
      const parent = raw[(i - 1) >> 1], child = raw[i]
      const bad = order === 'min' ? child < parent : child > parent
      if (bad) fail(`items are not a ${order}-heap: index ${i} (${child}) breaks its parent at index ${(i - 1) >> 1} (${parent})`)
    }
    const ops = (input.ops ?? []).map(op => (op.type === 'pop'
      ? { type: 'pop', value: text(op.value), moved: op.moved ?? null, end: -1, steps: [] }
      : { type: 'push', value: text(op.value), start: 0, end: 0, steps: [] }))
    return {
      items, ops, order, title: text(input.title ?? 'Heap'),
      compare: (input.compare ?? []).map(i => at(i, items.length, 'compare')),
    }
  },

  HeapTreeView(input) {
    const values = list(input.values, 'values', { min: 1, max: 2 ** 6 })
    const marks = input.marks ?? {}
    return { values, markFor: i => text(marks[i] ?? '') === 'null' ? '' : (marks[i] ? `htv-node--${marks[i]}` : '') }
  },

  HashMapView(input) {
    const maps = input.maps ?? (input.map ? [{ name: input.name ?? 'map', entries: input.map }] : []).concat(input.set ? [{ name: input.name ?? 'set', isSet: true, entries: input.set }] : [])
    if (!maps.length) fail('give maps: [{name, entries}]')
    return {
      maps: maps.map(m => {
        const isSet = Boolean(m.isSet)
        const pairs = isSet
          ? list(Array.isArray(m.entries) ? m.entries : Object.keys(m.entries ?? {}), `set ${m.name}`).map(v => [v])
          : Array.isArray(m.entries) ? m.entries : Object.entries(m.entries ?? {})
        if (pairs.length > LIMITS.hash) w_note(`${m.name ?? 'map'} has ${pairs.length} entries; the first ${LIMITS.hash} are shown.`)
        return { name: text(m.name ?? 'map'), isSet, keyLabel: text(m.keyLabel ?? 'key'), valueLabel: text(m.valueLabel ?? 'value'), entries: pairs }
      }),
      ops: [], skipped: 0,
    }
  },

  MatrixGrid(input) {
    const matrix = rectangular(input.matrix, 'matrix')
    const cell = c => (c ? [at(c[0], matrix.length, 'row'), at(c[1], matrix[0].length, 'column')] : null)
    return {
      matrix, label: text(input.label ?? 'Matrix'),
      activeCell: cell(input.activeCell), foundCell: cell(input.foundCell),
      highlightedCells: (input.highlightedCells ?? []).map(cell),
      dimmedCells: (input.dimmedCells ?? []).map(cell),
    }
  },

  GridBoard(input, w) {
    const grid = rectangular(input.grid, 'grid', LIMITS.grid)
    const roles = input.roles ?? {}
    checkRoleKeys(roles, grid, w)
    return {
      rows: grid.length, cols: grid[0].length, label: text(input.label ?? 'Grid'),
      caption: roleCaption(roles),
      cellAt: (r, c) => ({ label: text(grid[r][c] ?? ''), className: roles[`${r},${c}`] ? `is-${roles[`${r},${c}`]}` : '', title: `(${r}, ${c}) ${text(grid[r][c])}${roles[`${r},${c}`] ? ': ' + roles[`${r},${c}`] : ''}` }),
    }
  },

  PagedGrid(input, w) {
    const grid = rectangular(input.grid, 'grid', LIMITS.grid)
    const roles = input.roles ?? {}
    checkRoleKeys(roles, grid, w)
    return {
      rows: grid.length, columns: grid[0].length, label: text(input.label ?? 'Grid'),
      caption: roleCaption(roles),
      cellAt: (r, c) => ({ label: text(grid[r][c] ?? ''), className: roles[`${r},${c}`] ? `is-${roles[`${r},${c}`]}` : '', detail: roles[`${r},${c}`] ? `${roles[`${r},${c}`]}` : 'no role' }),
    }
  },

  DistanceMatrixView(input) {
    const matrix = rectangular(input.matrix, 'matrix', LIMITS.grid).map(row => row.map(v => (v === null || v === undefined || v === '∞' ? Infinity : v)))
    const cell = c => (c ? [at(c[0], matrix.length, 'row'), at(c[1], matrix[0].length, 'column')] : null)
    return {
      label: text(input.label ?? 'Distances'), matrix,
      activeCell: cell(input.activeCell), highlightedCells: (input.highlightedCells ?? []).map(cell),
      queueLabel: text(input.queueLabel ?? ''), queue: (input.queue ?? []).map(text),
    }
  },

  RecurrenceGrid(input, w) {
    const values = rectangular(input.values, 'values', LIMITS.grid)
    const rows = values.length, cols = values[0].length
    const roles = input.roles ?? {}
    checkRoleKeys(roles, values, w)
    const row = at(input.row ?? 0, rows, 'row'), column = at(input.column ?? 0, cols, 'column')
    return {
      caption: roleCaption(roles),
      rowLabels: (input.rowLabels ?? values.map((_, i) => String(i))).map(text),
      columnLabels: (input.columnLabels ?? values[0].map((_, j) => String(j))).map(text),
      row, column,
      valueAt: (r, c) => text(values[r]?.[c] ?? ''),
      roleAt: (r, c) => roles[`${r},${c}`] ?? '',
      label: text(input.label ?? 'Recurrence'),
    }
  },

  DPDependencyView(input) {
    const shape = input.shape ?? 'grid'
    const oneD = shape === 'linear' || shape === 'bitmask'
    const values = oneD ? list(input.values, 'values', { max: 200 }) : rectangular(input.values, 'values', LIMITS.grid)
    const cellOf = c => {
      if (oneD) return at(c, values.length, 'target')
      if (!Array.isArray(c)) fail('a grid target must be [row, column]')
      return [at(c[0], values.length, 'target row'), at(c[1], values[0].length, 'target column')]
    }
    const target = cellOf(input.target)
    const sources = (input.sources ?? []).map(s => ({ cell: cellOf(s.cell), note: text(s.note ?? ''), chosen: Boolean(s.chosen) }))
    return {
      title: text(input.title ?? 'DP transition'), labels: input.labels ?? {},
      shape, values, target, sources,
      recurrence: input.recurrence ?? '', why: input.why ?? '',
    }
  },

  GridRayOverlay(input) {
    const grid = rectangular(input.grid, 'grid', LIMITS.grid)
    const size = 40
    const center = c => ({ x: c[1] * size + size / 2, y: c[0] * size + size / 2 })
    return {
      gridSize: { width: grid[0].length * size, height: grid.length * size },
      caption: `${list(input.rays, 'rays', { min: 1, max: 200 }).length} comparison ray${input.rays.length === 1 ? '' : 's'}: ${input.rays.map(r => `(${r.from}) to (${r.to})`).join('; ')}.`,
      rays: list(input.rays, 'rays', { min: 1, max: 200 }).map((ray, i) => ({
        key: `ray-${i}`,
        from: center([at(ray.from[0], grid.length, 'from row'), at(ray.from[1], grid[0].length, 'from column')]),
        to: center([at(ray.to[0], grid.length, 'to row'), at(ray.to[1], grid[0].length, 'to column')]),
        color: ray.color ?? 'var(--primary, #2563eb)',
      })),
      className: '',
    }
  },

  GraphTraversalView(input, w) {
    const grid = input.grid ? rectangular(input.grid, 'grid', LIMITS.grid) : null
    if (grid) {
      const rows = grid.length, cols = grid[0].length
      return {
        title: text(input.title ?? 'Traversal'), n: rows * cols, edges: [], directed: false, labels: null,
        current: input.current ?? null, neighbour: input.neighbour ?? null,
        visited: input.visited ?? [], frontier: input.frontier ?? [], frontierKind: input.frontierKind ?? 'queue',
        done: input.done ?? [], tags: input.tags ?? {}, notes: input.notes ?? [],
        grid: { rows, cols, cells: grid.map(r => r.map(v => text(v))), blocked: (r, c) => text(grid[r][c]) === '#' },
      }
    }
    const n = int(input.n ?? (input.labels ? input.labels.length : 0), 'n', 1, LIMITS.graph)
    let edges = input.edges ?? []
    if (input.adjacency) {
      const adj = Array.isArray(input.adjacency) ? input.adjacency.map((vs, u) => [u, vs]) : Object.entries(input.adjacency)
      edges = adj.flatMap(([u, vs]) => vs.map(v => [Number(u), v]))
    }
    edges = list(edges, 'edges').map(([u, v]) => [at(u, n, 'edge start'), at(v, n, 'edge end')])
    const node = (x, label) => (x === null || x === undefined ? null : at(x, n, label))
    return {
      title: text(input.title ?? 'Traversal'), n, edges, directed: Boolean(input.directed),
      labels: input.labels ? input.labels.map(text) : null,
      current: node(input.current, 'current'), neighbour: node(input.neighbour, 'neighbour'),
      visited: (input.visited ?? []).map(v => at(v, n, 'visited')),
      frontier: (input.frontier ?? []).map(v => at(v, n, 'frontier')),
      frontierKind: input.frontierKind === 'stack' ? 'stack' : 'queue',
      done: (input.done ?? []).map(v => at(v, n, 'done')),
      tags: input.tags ?? {},
      notes: input.notes ?? [],
    }
  },

  WeightedGraphView(input) {
    const labels = typeof input.labels === 'number' ? Array.from({ length: input.labels }, (_, i) => String(i)) : (input.labels ?? null)
    const n = labels ? labels.length : int(input.n ?? 0, 'n', 1, 1e4)
    const names = labels ? labels.map(text) : Array.from({ length: n }, (_, i) => String(i))
    if (n > LIMITS.weighted) fail(`the graph has ${n} nodes; weighted graphs over ${LIMITS.weighted} nodes are not drawn`)
    const edges = list(input.edges, 'edges', { min: 1 }).map(([u, v, wt]) => [at(u, n, 'edge start'), at(v, n, 'edge end'), int(wt, 'weight', -1e9, 1e9)])
    const settled = (input.settled ?? []).length && typeof input.settled[0] === 'boolean'
      ? input.settled.flatMap((on, i) => (on ? [i] : []))
      : (input.settled ?? [])
    const dist = input.dist ? input.dist.map(d => (d === null || d === undefined || d === '∞' ? Infinity : d)) : null
    const built = wgraphState({
      labels: names, edges, directed: Boolean(input.directed), dist, before: input.before ?? null,
      settled, active: input.active ?? -1, pq: input.pq ?? null, pqLabel: input.pqLabel ?? 'Priority queue',
      edgeStates: input.edgeStates ?? {}, ops: input.ops ?? [], chosen: input.chosen ?? null, rejected: input.rejected ?? null,
      total: input.total, title: text(input.title ?? 'Weighted graph'),
    })
    if (!built.wgraph) fail('the graph is too large to draw')
    return built.wgraph
  },

  DisjointSetView(input, w) {
    const parent = list(input.parent, 'parent', { min: 1, max: LIMITS.nodes })
    const n = parent.length
    const root = i => {
      let x = i, steps = 0
      while (parent[x] !== x) {
        x = at(parent[x], n, `parent[${x}]`)
        if (++steps > n) fail('parent links form a cycle, so there is no root')
      }
      return x
    }
    parent.forEach((_, i) => root(i))
    const size = input.size ?? (() => {
      const counts = Array(n).fill(0)
      for (let i = 0; i < n; i++) counts[root(i)]++
      return parent.map((_, i) => (parent[i] === i ? counts[i] : 1))
    })()
    if (size.length !== n) fail('size must have one entry per element')
    return {
      parent, size,
      labels: input.labels ?? parent.map(String),
      ops: input.ops ?? [],
    }
  },

  StateTransitionDiagram(input) {
    const nodes = list(input.nodes, 'nodes', { min: 1, max: 24 })
    const width = 420, height = 220
    const cx = width / 2, cy = height / 2, radius = Math.min(width, height) / 2 - 56
    const laid = nodes.map((node, i) => {
      const n = isPlain(node) ? node : { id: node }
      const angle = (2 * Math.PI * i) / nodes.length - Math.PI / 2
      return {
        id: text(n.id), label: text(n.label ?? n.id), sub: n.sub ?? undefined, active: Boolean(n.active ?? (input.active !== undefined && text(input.active) === text(n.id))),
        x: Number.isFinite(n.x) ? n.x : cx + radius * Math.cos(angle),
        y: Number.isFinite(n.y) ? n.y : cy + radius * Math.sin(angle),
      }
    })
    const ids = new Set(laid.map(n => n.id))
    const edges = (input.edges ?? []).map(e => {
      if (!ids.has(text(e.from))) fail(`an edge starts at unknown state ${text(e.from)}`)
      if (!ids.has(text(e.to))) fail(`an edge ends at unknown state ${text(e.to)}`)
      return { from: text(e.from), to: text(e.to), label: e.label ?? undefined, active: Boolean(e.active), bend: e.bend ?? 0 }
    })
    return { nodes: laid, edges, width, height, title: text(input.title ?? 'State transitions') }
  },

  IntervalView(input) {
    const raw = list(input.intervals, 'intervals', { min: 1 })
    const intervals = raw.map((iv, i) => {
      const o = Array.isArray(iv) ? { start: iv[0], end: iv[1] } : iv
      if (!Number.isFinite(o.start) || !Number.isFinite(o.end)) fail(`interval ${i} needs numeric start and end`)
      if (o.start > o.end) fail(`interval [${o.start}, ${o.end}] has its start after its end`)
      return { start: o.start, end: o.end, role: o.role, group: o.group, label: o.label }
    })
    const roles = input.roles ?? {}
    for (const [i, role] of Object.entries(roles)) {
      if (!intervals[at(i, intervals.length, 'role index')]) continue
      intervals[Number(i)].role = text(role)
    }
    const built = intervalView({
      title: text(input.title ?? 'Intervals'), intervals,
      marker: input.marker ?? null, markerLabel: text(input.markerLabel ?? ''), closed: Boolean(input.closed), note: text(input.note ?? ''),
    })
    if (!built.interval) fail(`intervals over ${40} at once are not drawn`)
    return { ...built.interval, caption: roleCaption(roles) }
  },

  CoordinatePlane(input) {
    const points = (input.points ?? []).map(p => (Array.isArray(p) ? { x: p[0], y: p[1] } : p))
    for (const p of points) if (!Number.isFinite(p.x) || !Number.isFinite(p.y)) fail('every point needs numeric x and y')
    const rects = (input.rects ?? []).map(r => {
      for (const k of ['x1', 'y1', 'x2', 'y2']) if (!Number.isFinite(r[k])) fail(`every rectangle needs numeric ${k}`)
      return r
    })
    return { title: text(input.title ?? 'Plane'), points, rects, wedge: input.wedge ?? null }
  },

  BinaryTreeView(input, w) {
    const root = treeFromLevelOrder(input.values ?? (input.root ? null : []), 'values', w)
    const tree = input.root ? withPaths(input.root) : root
    const pathsOf = pathsByValue(tree, w)
    const pick = map => Object.fromEntries(Object.entries(map ?? {}).flatMap(([value, state]) => (pathsOf.get(text(value)) ?? []).map(p => [p, text(state)])))
    return { root: tree, states: pick(input.states), labels: pick(input.labels), label: text(input.label ?? 'Binary tree') }
  },

  BinaryTreeLane(input, w) {
    const tree = input.root ? withPaths(input.root) : treeFromLevelOrder(list(input.values, 'values', { max: LIMITS.nodes }), 'values', w)
    const pathsOf = pathsByValue(tree, w)
    const idOf = p => (p === '' ? 'root' : p)
    const relabel = node => (node ? { id: idOf(node.path), value: node.val, val: node.val, left: relabel(node.left), right: relabel(node.right) } : null)
    const roles = {}, tags = {}
    for (const [value, role] of Object.entries(input.roles ?? {})) {
      const paths = pathsOf.get(text(value))
      if (!paths) w.push(`Role for ${value}: no node has that value; ignored.`)
      for (const p of paths ?? []) roles[idOf(p)] = text(role)
    }
    for (const [value, label] of Object.entries(input.tags ?? {})) {
      const paths = pathsOf.get(text(value))
      if (!paths) w.push(`Tag for ${value}: no node has that value; ignored.`)
      for (const p of paths ?? []) tags[idOf(p)] = text(label)
    }
    return { title: text(input.title ?? 'Binary tree'), root: relabel(tree), roles, tags, note: input.note ?? undefined }
  },

  TreeTraversalView(input, w) {
    const tree = input.root ? withPaths(input.root) : treeFromLevelOrder(list(input.values, 'values', { max: LIMITS.nodes }), 'values', w)
    const pathsOf = pathsByValue(tree, w)
    const markers = {}
    for (const [value, state] of Object.entries(input.markers ?? {})) for (const p of pathsOf.get(text(value)) ?? []) markers[p === '' ? 'root' : p] = text(state)
    const relabel = node => (node ? { id: node.path === '' ? 'root' : node.path, val: node.val, left: relabel(node.left), right: relabel(node.right) } : null)
    return { root: relabel(tree), markers, label: text(input.label ?? 'Binary tree'), caption: roleCaption(input.markers) }
  },

  TreeDiagram(input, w) {
    const tree = input.root ? withPaths(input.root) : treeFromLevelOrder(list(input.values, 'values', { max: LIMITS.heapTree * 4 }), 'values', w)
    const positions = new Map(), nodes = [], edges = []
    let column = 0
    const place = (node, depth, parentId) => {
      if (!node) return
      const id = node.path === '' ? 'root' : node.path
      place(node.left, depth + 1, id)
      positions.set(id, { x: 30 + column * 56, y: 30 + depth * 70 })
      column++
      nodes.push({ id, val: node.val })
      if (parentId) edges.push({ fromId: parentId, toId: id })
      place(node.right, depth + 1, id)
    }
    place(tree, 0, null)
    const pathsOf = pathsByValue(tree, w)
    const ids = key => new Set(markedIds(input[key] ?? [], pathsOf, key, w).map(p => (p === '' ? 'root' : p)))
    return {
      positions, edges, nodes,
      activeIds: ids('active'), visitedIds: ids('visited'), queueIds: ids('queued'),
    }
  },

  RootedTreeDiagram(input, w) {
    let root = input.root
    if (!root) {
      const parent = list(input.parent, 'parent', { min: 1, max: LIMITS.nodes })
      const roots = parent.flatMap((p, i) => (p === -1 ? [i] : []))
      if (roots.length !== 1) fail('a parent list needs exactly one root (the entry -1)')
      const kids = new Map(parent.map((_, i) => [i, []]))
      parent.forEach((p, i) => { if (p !== -1) { if (!kids.has(p)) fail(`parent ${p} does not exist`); kids.get(p).push(i) } })
      const build = (id, seen) => {
        if (seen.has(id)) fail('the parent links form a cycle')
        seen.add(id)
        return { id: String(id), children: kids.get(id).map(k => build(k, seen)) }
      }
      root = build(roots[0], new Set())
      if (JSON.stringify(root).length && countNodes(root) !== parent.length) w.push('Some entries are not connected to the root, so they are not drawn.')
    }
    return { root, roles: input.roles ?? {}, title: text(input.title ?? 'Tree') }
  },

  RecursiveCallTree(input) {
    const nodes = list(input.nodes, 'nodes', { min: 1, max: LIMITS.nodes })
    const map = new Map(nodes.map(n => [String(n.id), n]))
    for (const n of nodes) if (n.parentId !== null && n.parentId !== undefined && !map.has(String(n.parentId))) fail(`call ${n.id} has unknown parent ${n.parentId}`)
    return {
      nodes: nodes.map(n => ({ ...n, id: String(n.id), parentId: n.parentId === null || n.parentId === undefined ? null : String(n.parentId), children: nodes.filter(c => String(c.parentId) === String(n.id)).map(c => String(c.id)), depth: n.depth ?? 0 })),
      activeNodeId: input.activeNodeId === undefined || input.activeNodeId === null ? null : String(input.activeNodeId),
      getTitle: n => text(n.title ?? `call ${n.id}`),
      getSubtitle: n => text(n.subtitle ?? ''),
      getState: n => (n.status ? [n.status] : []),
      getReturnValue: n => (n.returnValue === undefined ? [] : [text(n.returnValue)]),
      emptyLabel: 'No recursive calls yet.',
    }
  },

  TreeWalkView(input, w) {
    if (input.kind !== undefined && !WALK_KINDS[input.kind]) w.push(`Unknown walk kind ${JSON.stringify(input.kind)}; using recursion.`)
    return {
      kind: input.kind ?? 'recursion',
      stack: input.stack === undefined ? null : input.stack,
      order: input.order ?? [],
      orderLabel: text(input.orderLabel ?? 'Visit order so far'),
      decision: text(input.decision ?? ''),
    }
  },

  SegtreeView(input) {
    const values = list(input.values, 'values', { min: 1, max: LIMITS.segLeaves })
    const mode = input.mode ?? 'sum-add'
    if (!SEGTREE_MODES[mode]) fail(`mode must be one of ${Object.keys(SEGTREE_MODES).join(', ')}`)
    const n = values.length
    const tree = new SegTree(n, mode, values)
    if (input.query) { const [l, r] = input.query; tree.query(at(l, n, 'query start'), at(r, n, 'query end')) }
    if (input.update) {
      const [l, r, tag] = input.update
      tree.update(at(l, n, 'update start'), at(r, n, 'update end'), int(tag, 'update tag', -1e9, 1e9))
    }
    const snap = tree.snapshot()
    return { n, nodes: snap.nodes, ops: snap.ops, title: text(input.title ?? 'Segment tree'), coords: input.coords, note: input.note }
  },

  FenwickView(input) {
    const tree = list(input.tree, 'tree', { min: 1, max: 200 })
    const n = tree.length
    const mode = input.mode === 'max' ? 'max' : 'sum'
    const ops = (input.ops ?? []).map(op => {
      if (op.type === 'update') {
        const index = int(op.index, 'update index', 0, 1e6)
        return { type: 'update', index, value: text(op.value), mode, chain: index >= 1 && index <= n ? updateChain(index, n) : [] }
      }
      if (op.type === 'query') {
        const index = int(op.index, 'query index', 0, 1e6)
        const chain = index >= 1 ? queryChain(Math.min(index, n)) : []
        const parts = chain.map(c => ({ value: tree[c - 1] }))
        const total = mode === 'max' ? Math.max(...parts.map(p => p.value), -Infinity) : parts.reduce((s, p) => s + p.value, 0)
        return { type: 'query', index, mode, chain, parts, total: chain.length ? total : 0 }
      }
      fail(`fenwick op type must be update or query; got ${op.type}`)
    })
    return { tree, ops, title: text(input.title ?? 'Fenwick tree'), mode }
  },

  TrieView(input, warnings) {
    const word = text(input.word ?? '')
    const mode = input.mode === 'search' ? 'search' : 'insert'
    const words = (input.words ?? []).map(text)
    const trie = buildTrie(words)
    const ops = []
    let prefix = ''
    for (const ch of word) {
      const parent = prefix
      prefix += ch
      const exists = trie.has(prefix)
      if (mode === 'insert') {
        ops.push({ kind: exists ? 'reuse' : 'create', char: ch, prefix, parentPrefix: parent, node: prefix })
        trie.add(prefix)
      } else if (exists) {
        ops.push({ kind: 'reuse', char: ch, prefix, parentPrefix: parent, node: prefix })
      } else {
        ops.push({ kind: 'miss', char: ch, prefix, parentPrefix: parent })
        break
      }
    }
    if (!word) warnings.push('The word is empty, so there is no walk to show.')
    if (word && (mode === 'insert' || ops.length === word.length)) {
      ops.push({ kind: 'end', prefix: word, text: mode === 'insert' ? `'${word}' is stored; its last node is marked as a word end` : words.includes(word) ? `'${word}' is a stored word` : `'${word}' is not a stored word` })
    }
    return { word, ops, title: text(input.title ?? 'Trie operations') }
  },

  TrieStateDiagram(input) {
    const words = (input.words ?? []).map(text)
    if (words.length === 0) fail('give the words stored in the trie')
    const built = buildTrieDetail(words)
    if (built.size > LIMITS.trie) fail(`the trie has ${built.size} nodes; over ${LIMITS.trie} are not drawn`)
    const active = input.active === undefined || input.active === null ? null : text(input.active)
    if (active !== null && !built.has(active)) fail(`active prefix ${JSON.stringify(active)} is not in the trie`)
    const nodes = [...built.entries()].sort((a, b) => a[1].depth - b[1].depth).map(([prefix, info]) => ({
      id: prefix, parent: prefix === '' ? null : prefix.slice(0, -1), char: prefix === '' ? '' : prefix.slice(-1), prefix,
      terminal: info.terminal, pass: info.pass, total: info.pass, role: prefix === active ? 'active' : undefined,
    }))
    return { nodes, activeNode: active }
  },

  LinkedListLane(input, w) {
    let values, cycleTo = null
    if (input.head !== undefined) {
      const walked = fromListNodes(input.head, 'head')
      values = walked.values
      cycleTo = walked.cycleTo
    } else {
      values = list(input.values, 'values', { max: LIMITS.nodes })
    }
    const ids = values.map((_, i) => `n${i}`)
    if (input.cycleTo !== undefined && input.cycleTo !== null) cycleTo = at(input.cycleTo, values.length, 'cycleTo')
    const pointers = normalizeLinkPointers(input.pointers, values.length, ids, w)
    const roles = {}
    for (const [i, role] of Object.entries(input.roles ?? {})) roles[ids[at(i, values.length, 'role index')]] = text(role)
    return {
      title: text(input.title ?? 'Linked list'),
      nodes: values.map((v, i) => ({ id: ids[i], value: text(v) })),
      pointers, roles,
      cycleTo: cycleTo === null ? null : ids[cycleTo],
      note: input.note ?? undefined,
    }
  },

  LinkedListGraph(input) {
    const values = list(input.values, 'values', { max: LIMITS.nodes })
    const ids = values.map((_, i) => `n${i}`)
    const cycle = input.cycleStart === undefined || input.cycleStart === null || input.cycleStart < 0 ? -1 : at(input.cycleStart, values.length, 'cycleStart')
    const pointers = Object.entries(input.pointers ?? {}).map(([label, index]) => ({ label, nodeId: ids[at(index, values.length, `pointer ${label}`)] }))
    return {
      nodes: values.map((v, i) => ({ id: ids[i], val: text(v), nextId: i < values.length - 1 ? ids[i + 1] : (cycle >= 0 ? ids[cycle] : null) })),
      pointers,
      highlightedIds: (input.highlighted ?? []).map(i => ids[at(i, values.length, 'highlight')]),
      cycleStart: cycle,
      label: text(input.label ?? 'Linked list'),
    }
  },

  ListPointerView(input, w) {
    let nodes
    if (input.nodes) {
      nodes = list(input.nodes, 'nodes').map(n => ({ id: text(n.id), val: text(n.val), nextId: n.nextId ?? null, prevId: n.prevId ?? null }))
      const ids = new Set(nodes.map(n => n.id))
      for (const n of nodes) if (n.nextId !== null && !ids.has(text(n.nextId))) fail(`node ${n.id} points to unknown node ${n.nextId}`)
    } else {
      const values = list(input.values, 'values', { max: LIMITS.nodes })
      const ids = values.map((_, i) => `n${i}`)
      nodes = values.map((v, i) => ({ id: ids[i], val: text(v), nextId: i < values.length - 1 ? ids[i + 1] : null, prevId: input.doubly && i > 0 ? ids[i - 1] : null }))
    }
    const idOfIndex = i => nodes[at(i, nodes.length, 'pointer index')].id
    const pointers = Object.entries(input.pointers ?? {}).map(([label, where]) => ({
      label, nodeId: typeof where === 'number' && !input.nodes ? idOfIndex(where) : text(where),
    }))
    for (const p of pointers) if (!nodes.some(n => n.id === p.nodeId)) fail(`pointer ${p.label} refers to unknown node ${p.nodeId}`)
    return {
      title: text(input.title ?? 'Linked list pointers'),
      nodes, pointers,
      highlightedIds: (input.highlighted ?? []).map(i => (typeof i === 'number' && !input.nodes ? idOfIndex(i) : text(i))),
      detached: (input.detached ?? []).map(d => (isPlain(d) ? d : { id: text(d), val: text(d), nextId: null })),
      rewrites: input.rewrites ?? [],
      doubly: Boolean(input.doubly),
    }
  },

}

// ── Helpers used by adapters ────────────────────────────────────────────────
function normalizePointers(input, length, w) {
  if (!input) return []
  const entries = Array.isArray(input)
    ? input.map(p => ({ label: text(p.label), index: p.index, tone: p.tone }))
    : Object.entries(input).map(([label, index]) => ({ label, index }))
  return entries.map(p => ({ label: p.label, index: at(p.index, length, `pointer ${p.label}`), tone: p.tone ?? 'primary', id: `p-${p.label}`, boundary: false }))
}

function normalizeLinkPointers(input, length, ids, w) {
  if (!input) return []
  const entries = Array.isArray(input) ? input : Object.entries(input).map(([label, index]) => ({ label, index }))
  return entries.map(p => ({ label: text(p.label), id: ids[at(p.index, length, `pointer ${p.label}`)], tone: p.tone ?? 'primary' }))
}

function normalizeCounts(input, label) {
  if (Array.isArray(input)) {
    return input.map(pair => {
      if (!Array.isArray(pair) || pair.length !== 2) fail(`${label} pairs must be [key, count]`)
      if (!Number.isInteger(pair[1]) || pair[1] < 0) fail(`count for ${text(pair[0])} must be a whole number of 0 or more`)
      return [text(pair[0]), pair[1]]
    })
  }
  if (!isPlain(input)) fail(`${label} must be an object of counts`)
  return Object.entries(input).map(([k, c]) => {
    if (!Number.isInteger(c) || c < 0) fail(`count for ${k} must be a whole number of 0 or more`)
    return [k, c]
  })
}

function rectangular(value, label, maxSide = LIMITS.grid) {
  const rows = list(value, label, { min: 1, max: maxSide })
  if (!rows.every(Array.isArray)) fail(`${label} must be a list of rows`)
  const width = rows[0].length
  if (width === 0) fail(`${label} rows must not be empty`)
  if (!rows.every(r => r.length === width)) fail(`${label} rows must all have the same length`)
  if (width > maxSide) fail(`${label} has ${width} columns; at most ${maxSide} can be drawn`)
  return rows
}

function checkRoleKeys(roles, grid, w) {
  for (const key of Object.keys(roles)) {
    const [r, c] = key.split(',').map(Number)
    if (!(Number.isInteger(r) && Number.isInteger(c) && r >= 0 && c >= 0 && r < grid.length && c < grid[0].length)) {
      w.push(`Role for ${key} is outside the grid, so it is left out.`)
    }
  }
}

function countNodes(node) {
  return node ? 1 + node.children.reduce((s, c) => s + countNodes(c), 0) : 0
}

// Trie helpers: a set of every prefix, plus depth/terminal/pass counts.
function buildTrie(words) {
  const set = new Set([''])
  for (const word of words) for (let i = 1; i <= word.length; i++) set.add(word.slice(0, i))
  return set
}

function buildTrieDetail(words) {
  const info = new Map([['', { depth: 0, terminal: 0, pass: words.length }]])
  for (const word of words) {
    for (let i = 1; i <= word.length; i++) {
      const p = word.slice(0, i)
      const cur = info.get(p) ?? { depth: i, terminal: 0, pass: 0 }
      cur.pass++
      info.set(p, cur)
    }
    const end = info.get(word)
    if (end) end.terminal++
  }
  return info
}

// Roles are otherwise shown only by colour; this writes them out, so the reader gets them as words too.
function roleCaption(roles) {
  const entries = Object.entries(roles ?? {})
  if (entries.length === 0) return undefined
  return `States: ${entries.map(([where, role]) => `${where} is ${role}`).join('; ')}.`
}

// Notes written by the adapter (more entries than a view shows) — collected per call.
let w_notes = null
function w_note(message) { if (w_notes) w_notes.push(message) }

/**
 * Turns loose input into the props of one component_v2 view.
 * @param {string} name   a catalogue name, e.g. 'DisjointSetView' (case-insensitive)
 * @param {object} input  the data; see catalog.js for each view's fields
 */
export function normalizeView(name, input = {}) {
  const entry = viewEntry(name)
  if (!entry) {
    const near = suggestViewNames(name)
    return { ok: false, name: String(name ?? ''), props: null, errors: [`Unknown view "${name}".${near.length ? ` Did you mean ${near.join(', ')}?` : ''}`], warnings: [] }
  }
  const errors = [], warnings = []
  if (!isPlain(input)) return { ok: false, name: entry.name, props: null, errors: ['The view data must be an object.'], warnings }
  for (const key of entry.required) {
    if (input[key] === undefined || input[key] === null) errors.push(`${key} is required for ${entry.name}`)
  }
  if (errors.length) return { ok: false, name: entry.name, props: null, errors, warnings }
  const adapter = ADAPTERS[entry.name]
  if (!adapter) return { ok: false, name: entry.name, props: null, errors: [`${entry.name} has no adapter yet`], warnings }
  w_notes = warnings
  try {
    const props = adapter(input, warnings)
    return { ok: true, name: entry.name, props, errors, warnings }
  } catch (error) {
    if (error instanceof ViewError) return { ok: false, name: entry.name, props: null, errors: [error.message], warnings }
    return { ok: false, name: entry.name, props: null, errors: [`Could not prepare ${entry.name}: ${error?.message || error}`], warnings }
  } finally {
    w_notes = null
  }
}

