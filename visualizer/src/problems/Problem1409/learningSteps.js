// Scene data for the guided story. Kept free of JSX so the node test can import it directly.
// Every example here is authored for teaching; none is copied from a problem statement.

// Fixed edge-case inputs with the answers their scenes state. The test checks simulate() against these.
export const edgeExamples = {
  singleItem: { m: 1, queries: [1], answers: [0] },
  lastValueFirst: { m: 4, queries: [4], answers: [3] },
  firstValueFirst: { m: 4, queries: [1, 4], answers: [0, 3] },
  frontRepeat: { m: 4, queries: [2, 2, 2], answers: [1, 0, 0] },
  shiftChangesLater: { m: 4, queries: [3, 1, 3], answers: [2, 1, 1] },
  twoValueAlternation: { m: 2, queries: [2, 1, 2, 1], answers: [1, 1, 1, 1] },
  backEachTime: { m: 3, queries: [3, 2, 1], answers: [2, 2, 2] },
  maxSize: { m: 12, queries: [12, 1], answers: [11, 1] },
}

// Plain move-to-front simulation: returns the final list and the position recorded for each query.
export function simulate({ m, queries }) {
  let perm = Array.from({ length: m }, (_, i) => i + 1)
  const positions = queries.map(q => {
    const p = perm.indexOf(q)
    perm = [q, ...perm.filter(v => v !== q)]
    return p
  })
  return { perm, positions }
}

// Implementation scenes map to trace frame kinds, so each beat comes straight from run.frames.
export const KIND_FOR_SCENE = {
  'init-list': 'init',
  'find-position': 'find',
  'move-front': 'move',
  'return-answers': 'done',
}

const TEXT = {
  'input-output': 'The input is a size m and a list of queries, and every query is a value from 1 to m. The output is one zero-based position for each query, in the same order as the queries. Every answer is a whole number, so the result always has exactly one entry per query.',
  'expected-answer': 'Each query contributes exactly one position to the result. The position is read from the list as it stands when that query arrives, not from the starting list. The result is therefore the list of positions in query order.',
  'move-rule': 'For each query, find the value, record its zero-based position, and then move that value to the front. The move is part of the rule and happens after the record. Skipping the move would give the wrong answers for every later query.',
  'position-rule': 'A position is always read before the move for that query. Moving a value pushes the entries that were ahead of it one slot right, so later answers depend on earlier queries. This is why the order of the queries matters.',
  'edge-single-item': 'When m is 1, the list holds only the value 1. The only possible query is 1, which sits at position 0, and moving it to the front changes nothing. So the single answer is always 0.',
  'edge-last-value-first': 'When the first query is the last value of the starting list, its position is m minus 1 because nothing has moved yet. The example with m equal to 4 and the single query 4 gives the answer 3. This is the largest position a fresh list can produce.',
  'edge-first-value-first': 'When the first query is the value 1, it is already at the front and its position is 0. A later query for a value further back still sees the list after the move to the front. With m equal to 4 and the queries 1 then 4, the answers are 0 and 3.',
  'edge-front-repeat': 'After a value moves to the front, asking for it again finds it at position 0. Moving it to the front again leaves the list as it was, so every repeat keeps answering 0. With m equal to 4 and three queries for 2, the answers are 1, 0, and 0.',
  'edge-shift-changes-later': 'A value that moved away from the front is found at a different position later. Here 3 moves to the front, then 1 moves in front of it, so the second look for 3 finds it one slot further in. With m equal to 4 and the queries 3, 1, 3, the answers are 2, 1, and 1.',
  'edge-two-value-alternation': 'With only two values, each move swaps the front pair and both values keep their positions at 0 or 1. Querying the back value of the two-value list gives 1, and then the other value gives 1 again. With m equal to 2 and the queries 2, 1, 2, 1, every answer is 1.',
  'edge-back-each-time': 'When every query finds its value at the back of the list, each move pulls it forward and pushes the others back. In a three-item list, the queries 3, 2, 1 each find their value at position 2, because the value queried next is always the one that was last to move forward. The answers are therefore 2, 2, and 2.',
  'edge-max-size': 'The largest allowed list has twelve values, so a query for 12 on a fresh list returns 11. The second query for 1 then sees the list after 12 moved to the front, so it returns 1. With m equal to 12 and the queries 12 then 1, the answers are 11 and 1.',
  'list-state': 'The list starts as 1 through m, and each query changes it. That changing list is the state the whole method keeps track of. Reading it at the right moment is what makes each answer correct.',
  'why-recent-first': 'Each value that was just queried moves to the front, so recently used values sit near position 0. That is the reason a short scan from the front tends to find the next query quickly. The method itself does not rely on this, but it explains why the list is worth keeping as a plain array.',
  'shift-effect': 'Moving a value to the front pushes every entry that was ahead of it one slot right. A later query for one of those entries gets a position one larger than it would have had. The shift is the only way one query can affect another.',
  'scan-and-shift': 'Brute force scans the array to find the value, removes it, and inserts it at the front for every query. Each query costs about m steps for the scan and the shift, so the total is O(m times the number of queries). It is the simplest correct method, and with m at most twelve it is fast enough.',
  'linked-list-index': 'A linked list makes the move itself cheap, because detaching a node and placing it at the head takes constant time. Finding the node still means walking from the head, and that walk gives its position at the same time. The cost is still O(m) per query, so the extra pointers add code without making the worst case faster.',
  'fenwick-timestamps': 'Give each query a time stamp and mark the slot where each value currently sits, so the front is always the newest slot. A Fenwick tree counts the marked slots before a value, which gives its position in O((m + q) log(m + q)) time. It is faster for very long inputs, but it needs more machinery than the limits here require.',
  'chosen-strategy': 'Simulate the list directly and keep it as a plain array. The limits are small, so a scan and a shift for each query are clear, correct, and easy to check by hand. This is the approach the walkthrough follows.',
  'init-list': 'The trace starts with the list 1 through m in ascending order and no answers yet. Every later frame changes this list in some way.',
  'find-position': 'For each query, the trace locates the value and records its zero-based position before anything moves. The answer is stored in the result, one per query.',
  'move-front': 'Right after the record, the trace removes the value from its place and puts it at the front. The entries that were ahead of it shift one slot right, which is what later queries will see.',
  'return-answers': 'When every query has been handled, the trace returns the recorded positions in query order. That list is the answer.',
}

export function getLearningSteps({ scene, run }) {
  const kind = KIND_FOR_SCENE[scene.id]
  if (kind) {
    if (!run) return []
    return run.frames.filter(frame => frame.kind === kind).map(step => ({ title: scene.title, narration: step.message, step }))
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
