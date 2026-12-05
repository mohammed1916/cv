// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.

// Authored teaching inputs for the edge-case scenes. They are written for this explanation, not copied from any problem statement.
export const edgeExamples = {
  shortUnchanged: { s: '7', k: 2 },
  exactFit: { s: '4096', k: 4 },
  partialGroup: { s: '12345', k: 2 },
  twoDigitSum: { s: '9999', k: 2 },
  leadingZero: { s: '0005', k: 2 },
  maxGroup: { s: '98765432109876543210', k: 10 },
}

// Which authored example each edge-case scene demonstrates. Scenes without an entry use their own text only.
export const EDGE_EXAMPLE = {
  'edge-short-unchanged': 'shortUnchanged',
  'edge-exact-fit': 'exactFit',
  'edge-partial-group': 'partialGroup',
  'edge-two-digit-sum': 'twoDigitSum',
  'edge-leading-zero': 'leadingZero',
  'edge-max-group': 'maxGroup',
  'edge-min-group': 'partialGroup',
  'edge-many-rounds': 'partialGroup',
}

// Every string produced from s by the rounds, starting with s itself. Pure reference for the scenes.
export function roundsOf(s, k) {
  const out = [s]
  let current = s
  while (current.length > k) {
    let next = ''
    for (let start = 0; start < current.length; start += k) {
      let sum = 0
      for (const ch of current.slice(start, start + k)) sum += Number(ch)
      next += String(sum)
    }
    current = next
    out.push(current)
  }
  return out
}

// Implementation scenes draw their beats from trace frames of one phase.
const PHASE_FOR_SCENE = {
  'start-string': 'setup',
  'sum-groups': 'group',
  'merge-sums': 'merge',
  'return-answer': 'done',
}

const IMPLEMENTATION = {
  'start-string': 'The loop starts from the input string, because nothing has been replaced yet. The group size stays fixed for every round.',
  'sum-groups': 'Each group of k consecutive digits is summed from the current string. The sums are appended to the next string in order.',
  'merge-sums': 'After every group of the round is summed, the new string replaces the old one. The loop condition is checked again.',
  'return-answer': 'The loop ends when the string is no longer longer than k. That string is the answer.',
}

const IMPLEMENTATION_EMPTY = {
  'merge-sums': 'This input already fits within k, so no round runs and no merge happens.',
  'sum-groups': 'This input already fits within k, so no group is summed.',
}

const TEXT = {
  'input-output': 'The input is a string of 1 to 40 decimal digits and a group size k from 2 to 10. The output is a string of digits, not a single number.',
  'expected-answer': 'The answer is the string left after the rounds stop. For the current input it is shown above.',
  'round-rule': 'One round cuts the string into consecutive groups of k digits, replaces each group with the sum of its digits, and joins the sums in order. The last group may be shorter than k. Rounds repeat while the string is longer than k.',
  'read-round': 'A round must read every group from the string as it was at the start of the round. Replacing a group early would change the digits the later groups read.',
  'concatenate-sums': 'A group sum can have two digits, such as 18 for the group 99. Its digits are appended as text, so the new string can be longer than the old one for a round.',
  'stop-when-short': 'The loop checks the length after each round. A string with length k or less needs no more rounds, and it is the answer.',
  'recursive-rounds': 'A recursive function could call itself on the joined string. It does the same work as the loop, with one call for each round. The loop is simpler to inspect.',
  'track-positions': 'Positions could be tracked without building each new string. Each round still needs the digits of the new string, so the extra index bookkeeping gains nothing here.',
  'rewrite-in-place': 'Writing the sums back into the same string is risky, because a two-digit sum can need more room than its group. Building a separate string for each round avoids overwriting digits still to be read.',
  'chosen-simulation': 'Simulate the rounds: build the next string from the current one, and repeat until the length is at most k. The input is small enough that each round is cheap.',
}

const EDGE = {
  'edge-short-unchanged': 'The input 7 with k = 2 has one digit, which is not longer than k. No round runs, so the answer is 7 itself.',
  'edge-exact-fit': 'The input 4096 with k = 4 has length equal to k. It is not longer than k, so it is returned unchanged.',
  'edge-partial-group': 'The input 12345 with k = 2 ends in a group of one digit. The sums are 3, 7 and 5, giving 375, then 105, then 15.',
  'edge-two-digit-sum': 'The input 9999 with k = 2 gives sums of 18, so the first round produces 1818. The length does not shrink in that round, and the second round produces 99.',
  'edge-leading-zero': 'The input 0005 with k = 2 has groups 00 and 05, with sums 0 and 5. The answer is the string 05, so the leading zero is kept.',
  'edge-max-group': 'With k = 10 and a 20-digit input, each group has 10 digits and sums to 45. The two sums give 4545, which fits within k.',
  'edge-min-group': 'With k = 2, each group has only two digits. A shorter last group still gets summed, as in the partial-group example.',
  'edge-many-rounds': 'Some inputs need several rounds. For 12345 with k = 2, the string goes from 12345 to 375, then 105, then 15 before it fits.',
}

// One beat per frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phase = PHASE_FOR_SCENE[scene.id]
  if (phase) {
    if (!run) return []
    const frames = run.frames.filter(frame => frame.phase === phase)
    if (frames.length) return frames.map(step => ({ title: scene.title, narration: `${IMPLEMENTATION[scene.id]} ${step.message}`, step }))
    return [{ title: scene.title, narration: IMPLEMENTATION_EMPTY[scene.id] ?? IMPLEMENTATION[scene.id] }]
  }
  return [{ title: scene.title, narration: EDGE[scene.id] ?? TEXT[scene.id] ?? scene.title }]
}
