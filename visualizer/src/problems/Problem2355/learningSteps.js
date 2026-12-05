// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.

// Fixed teaching examples for the edge-case scenes. They are authored here, not copied from any problem statement.
export const edgeExamples = {
  single: [5],
  zeroShelf: [0, 0, 4, 0],
  equalCaps: [3, 3, 3],
  risingCaps: [1, 2, 3, 4],
  descendingCaps: [6, 4, 2],
  lowShelf: [9, 1, 9, 9],
}

// Best total for a shelf list, found by the same walk the trace uses (kept here so the module stays pure).
export function bestTotal(books) {
  let best = 0
  for (let r = 0; r < books.length; r++) {
    let cur = books[r]
    let sum = cur
    for (let k = r - 1; k >= 0; k--) {
      cur = Math.min(books[k], cur - 1)
      if (cur <= 0) break
      sum += cur
    }
    best = Math.max(best, sum)
  }
  return best
}

const TRACE_SCENES = ['end', 'extend', 'stop', 'record', 'done']

const WHY = {
  end: 'A section that ends at a shelf starts by taking the full cap of that shelf, because that is the most it can give there.',
  extend: 'Moving left, each shelf can give at most one less than the shelf to its right, and never more than its own supply.',
  stop: 'When the count would drop to zero, no positive count fits on that shelf, so the section cannot grow further left.',
  record: 'The total for this ending shelf is compared with the best total so far, and the larger one is kept.',
  done: 'After every ending shelf has been tried, the best recorded total is the answer.',
}

const TEXT = {
  'input-output': 'The input is an object with a books list: one entry per shelf, giving how many books that shelf holds. There are 1 to 12 shelves, each holding 0 to 12 books. The output is the largest total number of books you can take.',
  'expected-answer': 'For the current shelves, the answer is the best total over every contiguous run you could choose. The best total is what the trace returns at the end. Each candidate total depends only on the run and the counts taken from it.',
  'taken-rule': 'Only shelves that sit side by side may be used, and the counts taken must strictly increase from left to right. Every count is positive and never exceeds that shelf’s supply. A zero-supply shelf therefore ends any run that would need it.',
  'edge-single-shelf': 'A single shelf is a run of length one, so nothing constrains its count except its supply. You take the whole supply, which here is the only candidate.',
  'edge-zero-shelf': 'A shelf with zero books cannot give a positive count, so it cannot sit inside a chosen run. Runs that stop before it keep their totals, and the best run is the one that avoids it.',
  'edge-all-zero': 'If every shelf holds zero books, no positive count exists anywhere. The only possible total is zero, and the walk returns that from the start.',
  'edge-equal-caps': 'Equal supplies still need strictly rising counts, so the counts step down by one going left. Three shelves of three books give counts one, two and three.',
  'edge-rising-caps': 'When supplies already rise from left to right, each step left is limited only by the step down by one. The whole rising run can be taken in full.',
  'edge-descending-caps': 'When supplies fall from left to right, the walk from the right end hits a zero count quickly. A shorter run ending further left can total more.',
  'edge-low-shelf': 'A low shelf in the middle forces the counts on its left to drop sharply, which can cut a run short. The walk still finds the best total by comparing every ending shelf.',
  'edge-full-length': 'The longest input has twelve shelves, so the walk from each end visits at most twelve shelves. Every ending shelf is still checked, so the best total is never skipped.',
  'take-cap-at-end': 'Picture the run ending at one shelf. Taking that shelf’s full supply is the greatest count it can contribute, so it is the first choice.',
  'step-down-left': 'The shelf to the left must take a count strictly below the shelf on its right. Its count is the smaller of its own supply and one less than the count to its right.',
  'stop-at-zero': 'The run ends at the first shelf whose allowed count would be zero. Nothing further left can join, so the walk stops there.',
  'all-selections': 'One direct approach tries every run and every strictly rising set of counts inside it. It is correct for small inputs, but the number of choices grows very quickly.',
  'walk-each-end': 'Fixing each ending shelf and walking left once gives the best run for that end. Each walk is short when zero shelves appear, but it can still visit many shelves.',
  'stack-dp': 'A stack of earlier sections can reuse the best total for a shorter run where a walk would stop. This reduces repeated work, but it needs more careful bookkeeping.',
  'chosen-strategy': 'Walk left from each ending shelf, taking the largest count that still rises. Keep the best total seen. This matches the trace and is easy to check against an exhaustive search.',
}

// One beat per trace frame for the implementation scenes; text beats otherwise.
export function getLearningSteps({ scene, run }) {
  if (TRACE_SCENES.includes(scene.id)) {
    if (!run) return []
    const steps = run.frames.filter(frame => frame.phase === scene.id)
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${WHY[scene.id]} ${step.message}`.trim(), step }))
    return [{ title: scene.title, narration: WHY[scene.id] }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
