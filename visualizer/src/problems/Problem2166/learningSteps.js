// Scene-to-beat mapping for the guided story. Kept free of JSX so the node test can import it directly.

// Authored teaching inputs in the same JSON shape the input box accepts. They are not copied from any statement.
export const edgeExamples = {
  single: { size: 1, ops: [['all'], ['fix', 0], ['all'], ['flip'], ['one']] },
  twoFlips: { size: 3, ops: [['fix', 1], ['flip'], ['flip'], ['toString']] },
  repeatFix: { size: 3, ops: [['fix', 1], ['fix', 1], ['count']] },
  unfixEmpty: { size: 3, ops: [['unfix', 1], ['count'], ['one']] },
  flipEmpty: { size: 4, ops: [['flip'], ['count'], ['toString']] },
  fixAfterFlip: { size: 4, ops: [['flip'], ['fix', 2], ['unfix', 0], ['count'], ['toString']] },
}

const TEXT = {
  'input-output': 'The input is a bitset size and a list of calls, given as JSON. Each call either changes bits, flips every bit, or returns a query value. The output is the list of values returned by the queries, in order.',
  'expected-answer': 'Only query calls produce output, so the expected answer is the list of their returned values. Change calls return nothing in the answer list.',
  'logical-rule': 'A logical bit is the stored bit XOR a single flip flag. Flipping every bit only toggles the flag, so no individual bit has to be rewritten. Queries always read the logical bits.',
  'edge-single-bit': 'With one bit, all and one must both follow that bit alone. Setting it makes all true, and flipping it again makes one false.',
  'edge-two-flips': 'Two flips cancel out, so the bits return to the pattern they had before the first flip. The flag is back to zero and the stored bits are unchanged.',
  'edge-repeat-fix': 'Fixing a bit that is already one must not add to the count. The count only moves when a logical bit actually changes.',
  'edge-unfix-zero': 'Unfixing a bit that is already zero changes nothing. The count stays at zero, and one still reports false.',
  'edge-flip-empty': 'Flipping a fresh bitset makes every bit one, so the count becomes the full size. The stored bits stay zero and only the flag changes.',
  'edge-fix-after-flip': 'After a flip, a logical zero is a stored one, so fix and unfix must use the flag to decide which stored bit to change. Fixing an already-one bit does nothing.',
  'edge-tostring-after-flip': 'toString must read every bit through the flag, not the raw stored values. After a flip and one change, the string shows the inverted pattern.',
  'edge-fresh-queries': 'A fresh bitset has no ones, so all and one are both false for every valid size, and count is zero.',
  'store-with-flag': 'Storing each bit as-is means a flip touches every bit. Keeping a flag beside the bits lets one value say that all of them are inverted.',
  'cached-count': 'Counting ones by scanning on every query is slow when there are many queries. A cached count updates only when a logical bit changes, so all, one and count can read it directly.',
  'flip-toggle': 'After a flip, the new count of ones is the size minus the old count. So flip updates the flag and the cached count together, with no bit rewritten.',
  'rewrite-on-flip': 'Rewriting every stored bit on each flip is correct and simple. It costs time proportional to the size on every flip, which is too slow when flips are frequent.',
  'scan-on-query': 'Scanning all bits for each query needs no cached state. Each all, one or count call then costs time proportional to the size.',
  'two-copies': 'Keeping a normal copy and an inverted copy makes flip swap which one is active. Each fix or unfix must then update both copies, which doubles the storage.',
  'chosen-strategy': 'Keep the raw bits, a flip flag and a cached count of logical ones. Each fix or unfix is one check and one write, flip is one toggle, and the queries read the cached count.',
}

const WHY = {
  'init-bits': 'Before any call runs, every stored bit is zero, the flag is off, and the count is zero.',
  'apply-operation': 'Each call is applied in order, and a query records its returned value before the next call.',
  'return-results': 'After the last call, the recorded query values are the answer.',
}

const PHASE = { 'init-bits': 'start', 'apply-operation': 'op', 'return-results': 'done' }

// Edge-case and rule scenes use text beats; implementation scenes draw one beat per matching trace frame.
export function getLearningSteps({ scene, run }) {
  const phase = PHASE[scene.id]
  if (phase) {
    if (!run) return []
    const frames = (run.frames ?? []).filter(frame => frame.phase === phase)
    if (frames.length) return frames.map(step => ({ title: scene.title, narration: `${WHY[scene.id]} ${step.message}`.trim(), step }))
    return [{ title: scene.title, narration: WHY[scene.id] }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
