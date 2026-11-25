// Alien Dictionary: adjacent words give ordering edges between their first differing letters.
// Kahn's topological sort emits letters with no unmet predecessor; leftover letters mean a cycle.
// Adjacency is visited in sorted order so the same input always gives the same output.
export const phases = [
  { id: 'init', label: 'Collect letters', description: 'Every letter that appears becomes a node with no incoming edges yet.' },
  { id: 'edge', label: 'Add ordering edge', description: 'The first differing letters of two neighbouring words say which letter comes first.' },
  { id: 'invalid', label: 'Prefix conflict', description: 'A longer word cannot come before its own prefix, so no order exists.' },
  { id: 'queue', label: 'Queue sources', description: 'Letters with no unmet predecessor can be placed next.' },
  { id: 'emit', label: 'Emit letter', description: 'Place the dequeued letter at the end of the order.' },
  { id: 'relax', label: 'Relax edges', description: 'Remove this letter as a predecessor; a letter whose count reaches 0 joins the queue.' },
  { id: 'done', label: 'Complete', description: 'Return the order, or an empty string when a cycle blocks some letters.' },
]

// Input: a JSON array of lowercase words. Those limits are the official constraints as understood
// here (unverified against the statement); the solver itself accepts any letters.
export function parseInput(text) {
  let words
  try {
    words = JSON.parse(String(text ?? '').trim() || '[]')
  } catch {
    throw new Error('Enter the words as a JSON array, for example ["za","zb"].')
  }
  if (!Array.isArray(words)) throw new Error('Enter the words as a JSON array, for example ["za","zb"].')
  if (!words.every(word => typeof word === 'string' && /^[a-z]+$/.test(word))) {
    throw new Error('Every word must be a non-empty string of lowercase letters a–z.')
  }
  return words
}

export function buildTrace(words) {
  const frames = []
  const graph = new Map()
  const indegree = new Map()
  for (const word of words) {
    for (const letter of word) {
      if (!graph.has(letter)) { graph.set(letter, new Set()); indegree.set(letter, 0) }
    }
  }
  const letters = [...graph.keys()]
  const edges = []
  const order = []
  let queue = []
  let pair = null
  let pairAt = null

  const snap = fields => ({
    activeLine: 2, pair: null, pairAt: null, current: null, result: null, edge: null, queue: [], order: '', message: '',
    ...fields,
    letters: [...letters],
    edges: edges.map(([from, to]) => [from, to]),
    indegree: Object.fromEntries(letters.map(letter => [letter, indegree.get(letter)])),
    pair: pair ? [...pair] : null,
    pairAt,
    queue: [...queue],
    order: order.join(''),
  })

  frames.push(snap({ phase: 'init', activeLine: 2, message: `Collect ${letters.length} letter${letters.length === 1 ? '' : 's'} from the words.` }))

  for (let index = 1; index < words.length; index += 1) {
    const first = words[index - 1]
    const second = words[index]
    pair = [first, second]
    pairAt = index - 1
    if (first.startsWith(second) && first.length > second.length) {
      frames.push(snap({ phase: 'invalid', activeLine: 4, message: `"${first}" cannot come before its own prefix "${second}".` }))
      frames.push(snap({ phase: 'done', activeLine: 4, result: '', message: 'No valid order exists. Return an empty string.' }))
      return { input: words, result: '', frames }
    }
    for (let position = 0; position < Math.min(first.length, second.length); position += 1) {
      const left = first[position]
      const right = second[position]
      if (left === right) continue
      if (!graph.get(left).has(right)) {
        graph.get(left).add(right)
        indegree.set(right, indegree.get(right) + 1)
        edges.push([left, right])
        frames.push(snap({ phase: 'edge', activeLine: 5, current: left, message: `"${first}" vs "${second}": ${left} must come before ${right}.` }))
      }
      break
    }
  }
  pair = null
  pairAt = null

  queue = letters.filter(letter => indegree.get(letter) === 0)
  frames.push(snap({ phase: 'queue', activeLine: 6, message: `Start queue with letters that have no predecessor: [${queue.join(', ')}].` }))

  while (queue.length > 0) {
    const letter = queue.shift()
    order.push(letter)
    frames.push(snap({ phase: 'emit', activeLine: 8, current: letter, message: `Emit ${letter}; order so far "${order.join('')}".` }))
    for (const next of [...graph.get(letter)].sort()) {
      indegree.set(next, indegree.get(next) - 1)
      if (indegree.get(next) === 0) queue.push(next)
      frames.push(snap({ phase: 'relax', activeLine: 9, current: next, message: `${letter} → ${next}: ${next} has ${indegree.get(next)} predecessor(s) left.` }))
    }
  }

  const complete = order.length === letters.length
  const result = complete ? order.join('') : ''
  frames.push(snap({ phase: 'done', activeLine: complete ? 11 : 10, current: null, result,
    message: complete ? `Alien order: ${result}.` : 'A cycle blocks some letters. Return an empty string.' }))
  return { input: words, result, frames }
}

export const code = [
  'FUNCTION alienOrder(words)',
  '  graph ← each letter maps to an empty set; indegree[letter] ← 0',
  '  FOR EACH adjacent pair (first, second) IN words',
  '    IF first starts with second AND first is longer THEN RETURN ""',
  '    at the first differing position (left, right): add edge left → right if new',
  '  queue ← letters with indegree 0, in first-seen order',
  '  WHILE queue is not empty',
  '    letter ← dequeue; APPEND letter TO order',
  '    FOR EACH next IN graph[letter] (sorted): indegree[next] − 1; IF 0 THEN ENQUEUE next',
  '  IF length(order) < number of letters THEN RETURN ""  (cycle)',
  '  RETURN join(order)',
]

export const python = `from collections import deque
def alien_order(words):
    graph = {ch: set() for word in words for ch in word}
    indegree = {ch: 0 for ch in graph}
    for first, second in zip(words, words[1:]):
        if first.startswith(second) and len(first) > len(second):
            return ""
        for left, right in zip(first, second):
            if left != right:
                if right not in graph[left]:
                    graph[left].add(right)
                    indegree[right] += 1
                break
    queue = deque(ch for ch in graph if indegree[ch] == 0)
    order = []
    while queue:
        ch = queue.popleft()
        order.append(ch)
        for nxt in sorted(graph[ch]):
            indegree[nxt] -= 1
            if indegree[nxt] == 0:
                queue.append(nxt)
    return ''.join(order) if len(order) == len(graph) else ""`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 3, 3: 5, 4: 7, 5: 9, 6: 14, 7: 16, 8: 18, 9: 19, 10: 23, 11: 23 }
