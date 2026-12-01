// Topological sort with a uniqueness check: org is the only shortest supersequence exactly when,
// at every step, the set of available nodes has one element and that element is the next org value.
// Constraints from the official statement were NOT verified against local-reference (the statement is
// not in the recovered archive): 1 <= n, org is a permutation of 1..n, and seq values lie in 1..n.
// The visual caps org at VISUAL_ORG and all sequence entries at VISUAL_ENTRIES (labelled visual limits).
export const VISUAL_ORG = 16
export const VISUAL_ENTRIES = 64

export const phases = [
  { id: 'init', label: 'Start', description: 'Start the reconstruction check for org and the sequences.' },
  { id: 'check_nodes', label: 'Check values', description: 'Every value of org must appear in the sequences, and no value may be missing.' },
  { id: 'add_edge', label: 'Add constraint', description: 'Each adjacent pair in a sequence says the first value comes before the second.' },
  { id: 'start_queue', label: 'Available nodes', description: 'Nodes with no unmet predecessor are available to place next.' },
  { id: 'check_unique', label: 'Check uniqueness', description: 'More than one available node means two orders fit the constraints, so org is not the only one.' },
  { id: 'take', label: 'Place next', description: 'The single available node is the next value in the order.' },
  { id: 'match', label: 'Compare to org', description: 'The placed node must equal org at this position.' },
  { id: 'reject', label: 'Reject', description: 'The check fails: org is not the unique reconstruction.' },
  { id: 'done', label: 'Complete', description: 'Every value was placed in org order with one choice at each step.' },
]

export function parseInput(text) {
  let data
  try {
    data = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter {"org": [...], "seqs": [[...], ...]} as JSON.')
  }
  if (!data || !Array.isArray(data.org) || !Array.isArray(data.seqs)) throw new Error('The input needs an org array and a seqs array.')
  const { org, seqs } = data
  const n = org.length
  if (n < 1) throw new Error('org needs at least one value.')
  if (n > VISUAL_ORG) throw new Error(`The visual handles at most ${VISUAL_ORG} values in org.`)
  if (!org.every(Number.isInteger) || new Set(org).size !== n || org.some(v => v < 1 || v > n)) {
    throw new Error('org must be a permutation of 1..n.')
  }
  if (!seqs.every(seq => Array.isArray(seq) && seq.every(v => Number.isInteger(v) && v >= 1 && v <= n))) {
    throw new Error('Each sequence must hold integers in 1..n.')
  }
  const total = seqs.reduce((sum, seq) => sum + seq.length, 0)
  if (total > VISUAL_ENTRIES) throw new Error(`The visual handles at most ${VISUAL_ENTRIES} sequence entries in total.`)
  return { org, seqs }
}

export function buildTrace({ org, seqs }) {
  const frames = []
  const successors = new Map()
  const indegree = new Map()
  let queue = []
  let pos = 0
  let verdict = null
  const push = (phase, activeLine, message, why, compare = null) => frames.push({
    phase,
    activeLine,
    message,
    why,
    compare,
    org: [...org],
    pos,
    queue: [...queue],
    indegree: Object.fromEntries([...indegree].map(([v, d]) => [v, d])),
    edges: [...successors].flatMap(([a, list]) => list.map(b => [a, b])),
    verdict,
  })
  const finish = (phase, activeLine, message, why, result) => {
    verdict = result
    push(phase, activeLine, message, why)
    return { input: { org, seqs }, result, frames }
  }

  push('init', 1, `Check whether [${org.join(', ')}] is the only reconstruction.`,
    `We do this step and repeat it for each adjacent pair in the sequences, then place nodes one at a time. The check passes only if there is exactly one available node at every step and it matches org. Here we check [${org.join(', ')}].`)
  const nodes = new Set(seqs.flat())
  const countsMatch = nodes.size === org.length
  push('check_nodes', 3, `Values in sequences: ${nodes.size}; org length: ${org.length}.`,
    countsMatch ? `The sequences use ${nodes.size} distinct values, the same count as org. Next we check that each org value appears in them.` : `The sequences use ${nodes.size} distinct values, but org has ${org.length}. The counts differ, so org cannot be the unique answer.`,
    { left: { label: 'Values in sequences', value: nodes.size }, right: { label: 'org length', value: org.length }, op: '=', verdict: countsMatch ? 'Same count.' : 'Different count: not unique.' })
  if (nodes.size !== org.length || org.some(v => !nodes.has(v))) {
    return finish('reject', 3, 'A value of org is missing from the sequences, or the counts differ: not unique.',
      `The loop stops here before it starts, because the check failed. ${countsMatch ? 'An org value is absent from every sequence.' : 'The value counts do not match.'} Without every value in the sequences, no unique order can be proven.`, false)
  }

  for (const v of nodes) { successors.set(v, []); indegree.set(v, 0) }
  for (const seq of seqs) {
    for (let j = 1; j < seq.length; j++) {
      const a = seq[j - 1]
      const b = seq[j]
      if (!successors.get(a).includes(b)) {
        successors.get(a).push(b)
        indegree.set(b, indegree.get(b) + 1)
        push('add_edge', 6, `Constraint ${a} before ${b}.`,
          `Adjacent pair ${a}, ${b} in a sequence means ${a} must come before ${b}. Record that edge and count one more unmet predecessor for ${b}.`)
      }
    }
  }

  queue = [...nodes].filter(v => indegree.get(v) === 0).sort((a, b) => a - b)
  push('start_queue', 7, `Available nodes: [${queue.join(', ')}].`,
    `A node is available when no constraint says something must come before it. The available nodes right now are [${queue.join(', ')}].`)
  while (queue.length > 0) {
    if (queue.length !== 1) {
      return finish('reject', 9, `${queue.length} nodes are available [${queue.join(', ')}]: more than one order fits.`,
        `The loop stops here because ${queue.length} nodes are available at once, [${queue.join(', ')}]. Either could come next, so org is not the only valid order.`, false)
    }
    push('check_unique', 9, `Exactly one available node: ${queue[0]}.`,
      `Exactly one node is available, ${queue[0]}, so the next position has a single valid choice. Keep going.`,
      { left: { label: 'Available nodes', value: queue.length }, right: { label: 'Allowed', value: 1 }, op: '=', verdict: 'One choice: the order is forced here.' })
    const v = queue.shift()
    push('take', 10, `Place ${v} next.`, `Take ${v} as the next value in the order. It is the only one that could go here.`)
    if (org[pos] !== v) {
      return finish('reject', 11, `org[${pos}] is ${org[pos]}, but the constraints place ${v} here.`,
        `The loop stops here because org[${pos}] is ${org[pos]}, while the constraints force ${v} at this position. The order differs from org, so org is not the reconstruction.`, false)
    }
    push('match', 11, `org[${pos}] = ${v}: matches.`,
      `Compare org[${pos}] = ${org[pos]} with the placed value ${v}. They match, so this position agrees with org.`,
      { left: { label: `org[${pos}]`, value: org[pos] }, right: { label: 'Placed value', value: v }, op: '=', verdict: 'Match: continue.' })
    pos += 1
    for (const w of successors.get(v)) {
      indegree.set(w, indegree.get(w) - 1)
      if (indegree.get(w) === 0) queue.push(w)
    }
  }
  const ok = pos === org.length
  return finish(ok ? 'done' : 'reject', 13, ok ? 'Every value placed in org order with one choice at each step: unique.' : 'A cycle blocks some values: not unique.',
    ok
      ? `The loop stops here because no node is left to place. All ${org.length} values were placed, each with exactly one choice and in org order, so org is the only shortest supersequence.`
      : `The loop stops here because no node is available, yet only ${pos} of ${org.length} values are placed. The remaining values wait on each other in a cycle, so no order is forced.`,
    ok)
}

export const code = [
  'FUNCTION canRecoverOnlyOrg(org, seqs)',
  '  nodes ← values appearing in seqs',
  '  IF size(nodes) ≠ length(org) OR a value of org is not in nodes THEN RETURN false',
  '  FOR EACH seq IN seqs',
  '    FOR j FROM 1 TO length(seq) − 1',
  '      ADD edge seq[j−1] → seq[j] (once); indegree[seq[j]] += 1',
  '  queue ← nodes with indegree 0; pos ← 0',
  '  WHILE queue is not empty',
  '    IF length(queue) ≠ 1 THEN RETURN false',
  '    v ← pop(queue)',
  '    IF org[pos] ≠ v THEN RETURN false',
  '    pos ← pos + 1; decrease indegree of successors of v and enqueue those at 0',
  '  RETURN pos = length(org)',
]

export const python = `def can_recover_only_org(org, seqs):
    nodes = set(v for seq in seqs for v in seq)
    if len(nodes) != len(org) or any(v not in nodes for v in org):
        return False
    graph = {v: set() for v in nodes}
    indegree = {v: 0 for v in nodes}
    for seq in seqs:
        for j in range(1, len(seq)):
            a, b = seq[j - 1], seq[j]
            if b not in graph[a]:
                graph[a].add(b)
                indegree[b] += 1
    queue = [v for v in nodes if indegree[v] == 0]
    pos = 0
    while queue:
        if len(queue) != 1:
            return False
        v = queue.pop()
        if org[pos] != v:
            return False
        pos += 1
        for w in graph[v]:
            indegree[w] -= 1
            if indegree[w] == 0:
                queue.append(w)
    return pos == len(org)`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 7, 5: 8, 6: 11, 7: 13, 8: 15, 9: 16, 10: 18, 11: 19, 12: 21, 13: 26 }
