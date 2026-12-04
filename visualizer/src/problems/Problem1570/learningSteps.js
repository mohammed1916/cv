// Scene-to-beat mapping for the guided story of Problem 1570. Kept free of JSX so the node test can import it directly.
// Every example input here is authored for teaching; none is taken from a problem statement.

const dot = (a, b) => a.reduce((sum, v, i) => sum + v * b[i], 0)

// Fixed inputs for the edge-case scenes. Each one isolates a single edge case.
export const edgeExamples = {
  'edge-disjoint-support': { a: [1, 0, 2, 0], b: [0, 3, 0, 4] },
  'edge-zero-vector': { a: [0, 0, 0], b: [4, -2, 1] },
  'edge-single-coordinate': { a: [-3], b: [5] },
  'edge-negative-products': { a: [-2, 0, 4], b: [-1, 0, -5] },
}

const EDGE_TEXT = {
  'edge-disjoint-support': ({ a, b }) => `The nonzero entries of a sit at indices 0 and 2, while b is nonzero only at indices 1 and 3. No index has both entries nonzero, so every product is zero. The dot product is ${dot(a, b)}.`,
  'edge-zero-vector': ({ b }) => `Vector a is all zeros, so its table ends up empty. Every product a[i] times b[i] is zero whatever b holds. The dot product is ${dot([0, 0, 0], b)}.`,
  'edge-single-coordinate': ({ a, b }) => `With one coordinate the sum has exactly one term. The stored value ${a[0]} meets ${b[0]} at index 0. The dot product is ${dot(a, b)}.`,
  'edge-negative-products': ({ a, b }) => `Negative entries can flip signs and cancel. Index 0 gives ${a[0]} times ${b[0]} = ${a[0] * b[0]}, and index 2 gives ${a[2]} times ${b[2]} = ${a[2] * b[2]}. The dot product is ${dot(a, b)}.`,
}

const TEXT = {
  'input-output': 'The input is an object with two lists a and b of the same length. The output is one integer: the sum of a[i] times b[i] over every index i. The visualization limits each entry to a small integer range.',
  'expected-answer': 'The answer is a single number, the sum of the products at every index. Each product with a zero factor is zero, so only indices that are nonzero in both lists can change the sum.',
  'req-same-length': 'Both vectors have the same length, so index i in a lines up with index i in b. The problem guarantees this, so no index runs past the end of either list. The comparison is always one position to one position.',
  'req-integer-range': 'Each vector has between 1 and 12 entries, and each entry is an integer from -5 to 5 in this visualization. The small range keeps the picture readable. The method itself does not depend on these limits.',
  'req-zero-contributes-nothing': 'Any product with a zero factor is zero, so a zero entry never changes the total. This is the rule that lets the method skip zeros. Only indices where both entries are nonzero can move the sum.',
  'req-overlap-only': 'A product counts only when both vectors are nonzero at the same index. Matching is by position, not by value. Each counted product is added exactly once, at its own index.',
  'idea-skip-zeros': 'Think of each vector as a list of positions with weights. A position with weight zero contributes nothing, so it can be ignored. What remains is the sparse part that still needs work.',
  'idea-index-table': 'Keep the nonzero entries of a in a table keyed by index. A lookup then answers whether a has a nonzero value at that index. The table holds only as many entries as a has nonzero values.',
  'idea-match-by-index': 'Walk b once. At each index where b is nonzero, check the table, and if a has a stored value there, multiply and add. Each match contributes exactly one product to the total.',
  'alt-dense-loop': 'The simplest method multiplies every pair a[i] times b[i] and adds them up. It is correct, runs in O(n) time, and uses O(1) extra space. It still multiplies the zero pairs, which the sparse method avoids.',
  'alt-store-b': 'We could store the nonzero entries of b and walk a instead. The result is the same by symmetry, with the same O(n) time. Only the choice of which vector to store changes.',
  'alt-sorted-pairs': 'Each vector could be stored as a sorted list of index and value pairs, and two pointers could walk both lists together. That costs O(k1 + k2) for k1 and k2 nonzero entries. It avoids table lookups, but it needs the pairs kept in index order.',
  'chosen-store-a': 'Store the nonzero entries of a in a table, then walk b once and look each index up. This takes O(n) time and O(k) space, where k is the number of nonzero entries in a. It follows the problem mechanics directly.',
}

// The implementation scenes take one beat per trace frame with the matching phase.
const IMPL_PHASE = {
  'impl-start': 'start',
  'impl-store': 'store',
  'impl-scan': 'scan',
  'impl-match': 'match',
  'impl-done': 'done',
}

const PHASE_NOTE = {
  start: 'The table starts empty and the total starts at zero. Nothing is added until an index is nonzero in both vectors.',
  store: 'The table records only nonzero entries from a. A zero would never add to the total, so it is skipped.',
  scan: 'Each index of b is checked in turn. If b is zero there, or a has no stored entry, nothing is multiplied.',
  match: 'Both vectors are nonzero at this index, so the product goes into the total. This is the only step that changes the total.',
  done: 'Every index has been checked. The running total is the dot product.',
}

const FALLBACK = {
  'impl-match': 'No index is nonzero in both vectors, so no product is added and the total stays at zero.',
}

// Edge-case narration states its own answer, so the test can check it against the solver.
export function edgeNarration(id) {
  return EDGE_TEXT[id](edgeExamples[id])
}

export function getLearningSteps({ scene, run }) {
  const phase = IMPL_PHASE[scene.id]
  if (phase) {
    if (!run) return []
    const steps = run.frames.filter(frame => frame.phase === phase)
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${step.message} ${PHASE_NOTE[phase]}`, step }))
    return [{ title: scene.title, narration: FALLBACK[scene.id] ?? PHASE_NOTE[phase] }]
  }
  if (edgeExamples[scene.id]) return [{ title: scene.title, narration: edgeNarration(scene.id) }]
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
