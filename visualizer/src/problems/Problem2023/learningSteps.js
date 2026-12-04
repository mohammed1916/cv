// Scene-to-frame mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.

// Authored teaching inputs. Each one was written for this explanation; none is copied from a problem statement.
export const edgeExamples = {
  selfPair: { nums: ['2', '2', '2'], target: '22', expected: 6 },
  noPair: { nums: ['3', '4'], target: '99', expected: 0 },
  order: { nums: ['12', '3'], target: '123', expected: 1 },
  wholePiece: { nums: ['12', '1'], target: '12', expected: 0 },
  leadingZeros: { nums: ['0', '01'], target: '001', expected: 1 },
  splitTwo: { nums: ['4', '25', '42'], target: '425', expected: 1 },
}

// Every ordered pair of distinct indices, with its joined text and whether it equals the target.
export function orderedPairs({ nums, target }) {
  const pairs = []
  for (let i = 0; i < nums.length; i++) {
    for (let j = 0; j < nums.length; j++) {
      if (i === j) continue
      const joined = nums[i] + nums[j]
      pairs.push({ i, j, joined, match: joined === target })
    }
  }
  return pairs
}

// Implementation scenes map to trace phases from algorithm.js.
const PHASE_FOR_SCENE = {
  'pairs-start': 'start',
  'concatenate-check': 'check',
  'return-result': 'done',
}

const PHASE_WHY = {
  start: 'Nothing is joined yet, so the count starts at zero and the target stays fixed for the whole run.',
  check: 'Each ordered pair of distinct indices is joined in order and compared with the target. A match adds one to the count.',
  done: 'Every pair has been checked, so the counter holds the final answer.',
}

const TEXT = {
  'input-output': 'The input is a JSON object with nums, a list of digit strings, and target, a digit string. The visualizer accepts 2 to 30 strings of 1 to 8 digits each, and a target of 2 to 16 digits. The output is one whole number: how many ordered pairs of different indices join to the target.',
  'expected-answer': 'For the current input, the answer counts the ordered pairs (i, j) with i not equal to j and nums[i] + nums[j] equal to target. Order matters, so (i, j) and (j, i) are two pairs when both match. The answer is a plain integer and can be zero.',
  'pair-rule': 'A pair is two different indices, taken in order. It counts when joining the first string and then the second gives exactly the target. The strings are joined as text, never added as numbers, and no index is paired with itself.',
  'intuition-split': 'Think of the target as a string that two pieces must rebuild in order. The first piece is a prefix of the target and the second is the matching suffix. Every match is one way to cut the target into two pieces at some point.',
  'intuition-join': 'A pair is decided by a single join. Joining nums[i] then nums[j] either reproduces the target or it does not, and that yes-or-no answer is all the counting needs. Checking the join directly avoids reasoning about lengths or digits.',
  'intuition-distinct': 'The problem asks for distinct indices, not distinct strings. Two equal strings at different positions form two different pairs, so the check must respect positions as well as values. Skipping i equal to j removes only the pairs that would reuse one element.',
  'alt-all-pairs': 'The direct method tries every ordered pair of indices and joins the two strings. With n strings there are n times (n minus 1) pairs, so the work grows with the square of the list length. It is simple to verify, and the input limits keep it small.',
  'alt-split-counts': 'A faster idea cuts the target at every split point and counts how often each piece appears in the list. The matches for one split are the product of the two piece counts, with care when the two pieces are equal. This avoids most joins, but the equal-piece adjustment is easy to get wrong.',
  'alt-length-prune': 'Before joining, a pair can be skipped when the two lengths together differ from the target length. This prunes many joins at no cost, but in the worst case it still examines every pair. It is a refinement of the direct method rather than a different idea.',
  'chosen-strategy': 'The visualizer uses the direct method: two nested loops over the indices, skipping i equal to j, and a counter for matches. It is the clearest version to step through, and with at most 30 strings it finishes quickly. The split-count idea is kept as the faster alternative to compare against.',
}

const EDGE = {
  'edge-equal-halves': 'When i equals j, a pair would join a string with itself, so the loop skips it. The example has three equal strings, and only the six pairs of distinct indices count. Including the self-pairs would have inflated the answer.',
  'edge-repeated-strings': 'Equal strings at different positions are separate entries. Each one can pair with every other index, so the three equal strings in this example each contribute pairs. The count is the number of ordered index pairs, not the number of distinct strings.',
  'edge-no-pair': 'Sometimes no join produces the target. Here 3 and 4 can only join as 34 or 43, so 99 is unreachable and the count is zero. The answer is zero, which is a valid result rather than an error.',
  'edge-single-character': 'The target must have at least two characters, because a join needs two nonempty pieces. A one-character target cannot be split into two nonempty strings, so the input check rejects it before any step runs. This scene states the rule, and no trace is drawn for it.',
  'edge-order': 'Joining is not commutative, so the order of the pair matters. Here 12 followed by 3 makes 123, which matches, but 3 followed by 12 makes 312, which does not. Only one ordered pair counts, and the reverse is checked and rejected like any other.',
  'edge-whole-piece': 'A piece equal to the entire target cannot pair with itself alone, since a pair needs two indices. Here 12 equals the target, but joining it with 1 gives 121 or 112. The count is zero, even though one string already spells the target.',
  'edge-leading-zeros': 'Leading zeros are ordinary characters, because the join is text. Here 0 followed by 01 gives 001, which matches the target exactly, while 01 followed by 0 gives 010 and does not. No step ever drops a zero.',
  'edge-split-two': 'A match can use strings from anywhere in the list, not only neighbours. Here 4 and 25 join to 425, which matches, while 25 and 42 join to 2542, which does not. The check examines every pair, so it finds the match regardless of position.',
}

// Implementation beats come from the trace frames of the matching phase; every other scene is a text beat.
export function getLearningSteps({ scene, run }) {
  const phase = PHASE_FOR_SCENE[scene.id]
  if (phase) {
    const steps = run ? run.frames.filter(frame => frame.phase === phase) : []
    if (steps.length) {
      return steps.map(step => ({ title: scene.title, narration: `${PHASE_WHY[phase]} ${step.message}`, step }))
    }
    return [{ title: scene.title, narration: `${PHASE_WHY[phase]} This run has no frame for this phase, so the text describes it instead.` }]
  }
  return [{ title: scene.title, narration: EDGE[scene.id] ?? TEXT[scene.id] ?? scene.title }]
}
