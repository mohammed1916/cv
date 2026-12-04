// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.

// Authored teaching inputs for the edge-case scenes. They are our own choices, not taken from any problem statement.
export const edgeExamples = {
  odd: 7,
  smallest: 2,
  singlePart: 4,
  exactSum: 12,
  remainder: 8,
  largest: 400,
}

// Implementation scenes take their beats from the trace frames of one phase each.
const FRAME_KINDS = {
  'check-parity': ['check'],
  'take-parts': ['take'],
  'absorb-rest': ['absorb'],
  'return-result': ['done'],
}

const TEXT = {
  'input-output': 'The input is one positive integer total, at most 400. The output is a list of distinct positive even numbers that add up to that total, with as many numbers as possible. An odd total gives an empty list.',
  'expected-answer': 'The answer is the longest list of distinct positive even parts with the given sum. For a total of 12 that is 2, 4 and 6. Only the count of parts is maximized, so the parts themselves must still sum exactly to the total.',
  'even-parts-rule': 'Every part must be a positive even number, and no two parts may be equal. The parts must sum exactly to the total, so nothing can be left over. Maximizing the count means using the smallest even values first.',
  'edge-odd-total': 'An odd total cannot be split into even parts, because a sum of even numbers is always even. The procedure returns an empty list as soon as it sees the odd total. For 7, the answer is an empty list.',
  'edge-tiny-odd': 'A total of one is odd, and the smallest positive even number is two. Nothing can be formed, so the answer is an empty list. The parity check handles this without any further work.',
  'edge-smallest-total': 'A total of two is the smallest positive even total. It forms exactly one part, the number two itself. The loop takes the part two, and the remainder is zero.',
  'edge-single-part': 'A total of four could look like two plus two, but parts must be distinct. Taking the part two leaves two, which is too small for the next candidate four. The leftover two is added to the part two, so the single part is four.',
  'edge-exact-sum': 'A total of twelve is exactly two plus four plus six. Each consecutive even value fits exactly, so the leftover is zero and nothing needs to be adjusted. The answer has three parts.',
  'edge-remainder': 'A total of eight takes two, which leaves six. Four fits as well, which leaves two. Six no longer fits, so the leftover two is added to the last part, which becomes six. The answer is 2 and 6.',
  'edge-largest-total': 'The largest allowed total is 400. The greedy steps take the even values 2, 4, up to 38, which uses 380. The remaining 20 is added to the last part, so the largest part becomes 58.',
  'edge-rejected-zero': 'Zero is not a positive integer, so the input check rejects it before any step runs. The problem asks for positive even parts, and an empty total has no parts to name.',
  'parity-first': 'Every even number is a multiple of two, so any sum of even numbers is even. That makes the parity of the total the first thing to check. An odd total ends the search immediately.',
  'smallest-first': 'Using the smallest even values first leaves the most room for the next part. Each choice of a small part keeps the most total left for the rest. That is why the search takes two, then four, then six.',
  'leftover-stays-even': 'Any leftover after the greedy steps is an even number smaller than the next candidate. Adding it to the last chosen part keeps every part even and distinct. The count of parts does not change.',
  'try-every-split': 'One approach lists every set of distinct even parts with the total and keeps the longest. It is correct, because every candidate is checked. Its work grows very quickly as the total grows.',
  'sum-table': 'A table over reachable sums can record, for each total, the most parts that fit. It is correct, but it needs a row for every total up to the input. The method is more machinery than this problem requires.',
  'greedy-smallest': 'Taking the smallest even values in order, while the rest still allows the next one, reaches the maximum count. The leftover is absorbed by the last part. The work is about the square root of the total.',
  'chosen-strategy': 'Take the smallest even parts in order while the remaining total can still hold the next one. Add any leftover to the last part so every part stays even and distinct. This gives the most parts with a short loop.',
  'check-parity': 'The procedure first asks whether the total is even. For an odd total it returns an empty list at once.',
  'take-parts': 'Each pass takes the next even value and subtracts it from the remaining total. The loop continues while the remaining total is at least the next value.',
  'absorb-rest': 'When the loop stops, the remaining total is less than the next even value. That leftover is added to the last part, which keeps every part even and distinct.',
  'return-result': 'The list of parts is the answer. Its length is the maximum count, and its parts sum exactly to the total.',
  'walkthrough': 'Follow the full execution from start to finish, one operation at a time. Each frame shows the parts taken, the leftover and the line of the procedure that runs.',
}

// One beat per frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const kinds = FRAME_KINDS[scene.id]
  if (kinds) {
    const frames = run?.frames ?? []
    const steps = frames.filter(frame => kinds.includes(frame.kind ?? frame.phase))
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${step.why ?? ''} ${step.message}`.trim(), step }))
    return [{ title: scene.title, narration: 'An odd total returns before the loop, so this step does not run for this input.' }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
