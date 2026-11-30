// Growing tree: vertex k+1 joins under parent[k]; after each query the tree is scored.
// Each vertex keeps its three longest branch lengths in slots (first >= second >= third).

export const phases = [
  { id: 'setup', label: 'Setup', description: 'Vertex 1 is the whole tree before any query.' },
  { id: 'arrive', label: 'Vertex arrives', description: 'The next vertex joins under its chosen parent.' },
  { id: 'reset', label: 'Reset slots', description: 'Every vertex starts this query with empty slots.' },
  { id: 'pass1', label: 'Pass 1: bottom-up', description: 'Each vertex reports its branch length (second slot + 1) to its parent, which keeps it if it is long enough.' },
  { id: 'pass2', label: 'Pass 2: top-down', description: 'Each vertex receives the best branch its parent can offer without going back, and keeps it if it is long enough.' },
  { id: 'score', label: 'Score', description: 'The score is the largest second slot over all vertices, plus one.' },
  { id: 'result', label: 'Result', description: 'Return the score after every query.' },
]

// Official-style structure: query k attaches vertex k+1 under an existing vertex 1..k.
// The 30-query cap is a visual limit so the tree stays readable; the solver itself has no such cap.
export const VISUAL_MAX_QUERIES = 30

export function parseInput(text) {
  const parents = JSON.parse(text)
  if (!Array.isArray(parents) || parents.length < 1) throw new Error('Enter a JSON array with at least one parent number.')
  if (parents.length > VISUAL_MAX_QUERIES) throw new Error(`Visual limit: at most ${VISUAL_MAX_QUERIES} queries are drawn. Shorter inputs keep the tree readable.`)
  parents.forEach((v, i) => {
    // Query i+1 adds vertex i+2 under an existing vertex, so the parent must be one of vertices 1..i+1.
    if (!Number.isInteger(v) || v < 1 || v > i + 1) throw new Error(`Query ${i + 1}: the parent must be an existing vertex from 1 to ${i + 1}.`)
  })
  return parents
}

// Pseudocode line numbers used by frames (1-based, matching `code` below).
const L = { setup: 2, arrive: 4, reset: 5, from: 9, score: 11, result: 12, kept1: 14, kept2: 15, kept3: 16, pruned: 17 }

function slotLine(rank) { return rank ? [L.kept1, L.kept2, L.kept3][rank - 1] : L.pruned }

export function buildTrace(parents) {
  const frames = []
  const answers = []
  frames.push({
    phase: 'setup', chapter: 'Setup', activeLine: L.setup, why: 'A tree needs a starting vertex before any query can attach a new one to it.', compare: null,
    message: `Vertex 1 is the whole tree. There are ${parents.length} queries. Each query attaches the next vertex, then we score the tree.`,
    scene: { root: { id: 1, children: [] }, roles: { focus: 1 }, panel: null, slots: null, incoming: null, answers: [], query: 0 },
  })

  for (let k = 1; k <= parents.length; k++) {
    const size = k + 1
    const parent = [0, ...parents.slice(0, k).map(v => v - 1)] // zero-based; vertex index 0 is the root
    const nodes = Array.from({ length: size }, (_, i) => ({ id: i + 1, children: [] }))
    for (let i = 1; i < size; i++) nodes[parent[i]].children.push(nodes[i])
    const slots = makeSlots(size)
    const sceneOf = (roles, panel, incoming, extra = {}) => ({
      root: nodes[0], roles, panel, incoming, slots: slots.snapshot(), answers: [...answers], query: k, ...extra,
    })

    const newcomer = size - 1
    frames.push({
      phase: 'arrive', chapter: `Query ${k} · vertex ${size} arrives`, activeLine: L.arrive, compare: null,
      why: `Query ${k} gives parents[${k}] = ${parent[newcomer] + 1}, so the new edge must hang from vertex ${parent[newcomer] + 1}, which already exists.`,
      message: `Query ${k}: vertex ${size} joins under vertex ${parent[newcomer] + 1}. The tree now has ${size} vertices.`,
      scene: sceneOf({ new: size, target: parent[newcomer] + 1 }, parent[newcomer] + 1, null),
    })
    frames.push({
      phase: 'reset', chapter: `Query ${k} · reset`, activeLine: L.reset, compare: null,
      why: `The branches below each vertex change when a leaf is added, so the ${size} vertices must start from empty slots for this query.`,
      message: 'Every vertex starts with empty slots. A slot holds one branch length below that vertex, and first ≥ second ≥ third.',
      scene: sceneOf({}, null, null),
    })

    // Pass 1, bottom-up: children have larger indices than their parents, so walking down visits children first.
    for (let idx = size - 1; idx >= 1; idx--) {
      const p = parent[idx]
      const d = slots.second[idx] + 1
      const before = [slots.first[p], slots.second[p], slots.third[p]]
      const rank = slots.insert(p, d)
      const v = idx + 1
      const cmpAgainst = rank ? before[rank - 1] : before[2]
      const compare = {
        left: { label: `Branch from ${v}`, value: d },
        right: { label: rank === 1 ? `Vertex ${p + 1} first slot` : rank === 2 ? `Vertex ${p + 1} second slot` : `Vertex ${p + 1} third slot`, value: cmpAgainst },
        op: rank ? '>' : '<=',
        verdict: rank ? `Longer, so it takes slot ${rank} at vertex ${p + 1}.` : `Not longer than its third slot, so it is pruned.`,
      }
      frames.push({
        phase: 'pass1', chapter: `Query ${k} · pass 1 · bottom-up`, activeLine: slotLine(rank),
        why: `Vertex ${v} has no unfinished children, so its second slot ${d - 1} is final and can be reported up to vertex ${p + 1}.`,
        compare,
        message: `Vertex ${v} reports branch length ${d} (its second slot ${d - 1} plus 1) to vertex ${p + 1}. ${rank
          ? `Vertex ${p + 1} keeps it in slot ${rank}.`
          : `Vertex ${p + 1} already has three branches at least this long, so this one is pruned.`}`,
        scene: sceneOf({ focus: v, target: p + 1 }, p + 1, { to: p + 1, value: d, rank }),
      })
    }

    // Pass 2, top-down: each vertex receives the best branch its parent can offer without going back.
    for (let idx = 1; idx < size; idx++) {
      const p = parent[idx]
      const useThird = slots.second[p] <= slots.second[idx] + 1
      const from = useThird ? slots.third[p] : slots.second[p]
      const d = from + 1
      const v = idx + 1
      const compare = {
        left: { label: `Vertex ${p + 1} second slot`, value: slots.second[p] },
        right: { label: `Vertex ${v} second slot plus 1`, value: slots.second[idx] + 1 },
        op: useThird ? '<=' : '>',
        verdict: useThird ? 'The parent\'s best branch may run back through vertex ' + v + ', so its third slot is offered.' : 'The parent\'s best branch does not run back through vertex ' + v + ', so its second slot is offered.',
      }
      const rank = slots.insert(idx, d)
      frames.push({
        phase: 'pass2', chapter: `Query ${k} · pass 2 · top-down`, activeLine: L.from,
        why: `Vertex ${v} must receive the best branch from above that avoids its own subtree, so the parent's slot choice depends on vertex ${v}'s second branch.`,
        compare,
        message: `Vertex ${p + 1} offers vertex ${v} a branch of ${d}, from its ${useThird ? 'third' : 'second'} slot (${from} plus 1). ${useThird
          ? `Its second slot is no longer than vertex ${v}'s own second branch plus one, so the third slot is used.`
          : `Its second slot is longer than vertex ${v}'s own second branch plus one, so the second slot is used.`} ${rank
          ? `Vertex ${v} keeps it in slot ${rank}.`
          : `Vertex ${v} has three branches at least this long, so it is pruned.`}`,
        scene: sceneOf({ focus: p + 1, target: v }, v, { to: v, value: d, rank }),
      })
    }

    let best = 0
    for (let i = 0; i < size; i++) if (slots.second[i] > best) best = slots.second[i]
    const bestVertex = slots.second.findIndex(s => s === best) + 1
    const answer = best + 1
    answers.push(answer)
    frames.push({
      phase: 'score', chapter: `Query ${k} · score`, activeLine: L.score, compare: null,
      why: `The score is defined by the largest second slot, so the largest second slot ${best} gives the score ${best + 1} for this query.`,
      message: `The largest second slot is ${best}, at vertex ${bestVertex}. So the tree after query ${k} scores ${answer}.`,
      scene: sceneOf({ best: bestVertex }, bestVertex, null, { scoreOfQuery: answer }),
    })
  }

  frames.push({
    phase: 'result', chapter: 'Result', activeLine: L.result, compare: null,
    why: 'Every query has its own score, so the answers are collected in query order.',
    message: `Scores after each query: ${answers.join(', ')}.`,
    scene: { root: { id: 1, children: [] }, roles: {}, panel: null, slots: null, incoming: null, answers: [...answers], query: parents.length },
  })
  return { input: parents, result: answers, frames }
}

// Slots for every vertex of one query. insert keeps the three largest values, returning the slot (1-3) or 0.
function makeSlots(size) {
  const first = Array(size).fill(0), second = Array(size).fill(0), third = Array(size).fill(0)
  const insert = (v, d) => {
    if (d > first[v]) { third[v] = second[v]; second[v] = first[v]; first[v] = d; return 1 }
    if (d > second[v]) { third[v] = second[v]; second[v] = d; return 2 }
    if (d > third[v]) { third[v] = d; return 3 }
    return 0
  }
  const snapshot = () => Array.from({ length: size }, (_, i) => [first[i], second[i], third[i]])
  return { first, second, third, insert, snapshot }
}

export const code = [
  'FUNCTION scores_after_each_query(parents)',                  // 1
  '  answers ← empty list',                                     // 2
  '  FOR k = 1 TO length(parents)',                             // 3
  '    vertex k+1 joins under parents[k]; reset every slot',    // 4
  '    all slots ← empty',                                      // 5
  '    FOR v = k+1 DOWN TO 2: insert(parent[v], second[v] + 1)', // 6
  '    FOR v = 2 TO k+1:',                                      // 7
  '      p ← parent[v]',                                        // 8
  '      from ← third[p] if second[p] ≤ second[v] + 1 else second[p]', // 9
  '      insert(v, from + 1)',                                  // 10
  '    append (max second slot + 1) TO answers',                // 11
  '  RETURN answers',                                           // 12
  'FUNCTION insert(v, d)',                                      // 13
  '  IF d > first[v]: shift slots down, first[v] ← d',          // 14
  '  ELSE IF d > second[v]: second[v] ← d',                     // 15
  '  ELSE IF d > third[v]: third[v] ← d',                       // 16
  '  ELSE: pruned',                                             // 17
]

export const python = `def scores_after_each_query(parents):
    answers = []
    for k in range(1, len(parents) + 1):
        size = k + 1
        parent = [0] + [p - 1 for p in parents[:k]]
        first = [0] * size
        second = [0] * size
        third = [0] * size

        def insert(v, d):
            if d > first[v]:
                third[v], second[v], first[v] = second[v], first[v], d
                return 1
            if d > second[v]:
                third[v], second[v] = second[v], d
                return 2
            if d > third[v]:
                third[v] = d
                return 3
            return 0

        for v in range(size - 1, 0, -1):
            insert(parent[v], second[v] + 1)
        for v in range(1, size):
            p = parent[v]
            from_slot = third[p] if second[p] <= second[v] + 1 else second[p]
            insert(v, from_slot + 1)
        answers.append(max(second) + 1)
    return answers`

// Pseudocode line -> Python line for every line a frame can highlight.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 5, 5: 6, 6: 22, 7: 24, 8: 25, 9: 26, 10: 27, 11: 28, 12: 29, 13: 10, 14: 11, 15: 14, 16: 17, 17: 20 }
