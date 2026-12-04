// Pure learning-step logic for Problem 1525. No JSX here: the scene component lives in LearningScenes.jsx.

// Authored edge inputs. Each edge scene shows its own run of one of these strings.
export const EDGE_EXAMPLES = {
  'edge-repeated': 'zzzz',
  'edge-no-split': 'q',
  'edge-all-distinct': 'wxyz',
  'edge-boundary': 'abcdefgh'.repeat(25),
}

const WHY = {
  start: 'Each split needs one number from each side before a verdict is possible.',
  prefix: 'The left side of a split is a prefix, so its distinct count can only grow as the scan moves right.',
  suffix: 'The right side of a split is a suffix, so one right-to-left scan gives every suffix count.',
  compare: 'A split is good only when its two counts match exactly.',
  count: 'A matching split adds one to the running total.',
  done: 'Every split has been compared, so the running total is the answer.',
}

const BUILD_PHASE = {
  'build-start': 'start',
  'build-prefix': 'prefix',
  'build-suffix': 'suffix',
  'build-compare': 'compare',
  'build-count': 'count',
  'build-done': 'done',
}

// Static narration for the problem, requirement, intuition, alternative and selection scenes.
const TEXT = {
  'problem-input': 'The input is one string of lowercase letters a to z, between 1 and 200 characters long. Think of it as a row of cells numbered 0, 1, 2, and so on. Every split point sits in the gap between two neighbouring cells.',
  'problem-goal': 'The goal is to count split points. A split cuts the string into a nonempty left part and a nonempty right part. A split is good when both parts hold the same number of distinct letters.',
  'requirement-letters': 'Only lowercase letters a to z are valid input. Any other character, or an empty string, is outside the rules. The visualisation checks this before it runs anything.',
  'requirement-split': 'Both parts must be nonempty, so a string of length n has exactly n minus 1 split points. A split after position 0 leaves the first letter alone on the left. Nothing is ever split before the first letter or after the last one.',
  'requirement-distinct': 'The comparison uses distinct letters, not total characters. The part "aaab" has 2 distinct letters even though it has 4 characters. A repeated letter never raises the count of its side.',
  'requirement-count': 'The answer is a single number: how many split points are good. Each split is judged on its own, so one string can have several good splits. The output does not list the splits themselves.',
  'edge-repeated': 'When every letter is the same, each side of any split has exactly one distinct letter, so every split is good. For "zzzz" that gives 3 good splits, one for each of its 3 split points.',
  'edge-no-split': 'A one-letter string has no split point, because both parts must be nonempty. For "q" the loop over split points never runs, and the answer is 0.',
  'edge-all-distinct': 'When every letter is different, a left part of length k has k distinct letters. The counts match only when both parts have the same length. For "wxyz" that happens once, at the middle split, so the answer is 1.',
  'edge-boundary': 'The longest allowed input has 200 letters and 199 split points. This string uses only eight different letters, so each side caps at eight distinct letters. Splits where both sides reach that cap are good, and the answer is 185.',
  'intuition-growth': 'Read the string from left to right and a prefix only gains letters. Each new position either repeats a letter already seen or adds a new one. So the prefix distinct count never goes down as the split moves right.',
  'intuition-scan': 'A left-to-right pass fills in every prefix count, and a right-to-left pass fills in every suffix count. Both passes touch each character once. After that, every split is answered by reading two stored numbers.',
  'intuition-compare': 'A split needs two numbers: the prefix count ending at position i and the suffix count starting at position i plus 1. The split is good when these two numbers are equal. The split itself needs no letter-by-letter comparison.',
  'alt-recount': 'The direct approach counts the distinct letters on both sides of every split again. That is correct, but it repeats work: at length 200 it means about 200 recounts of up to 200 characters. It is a baseline, not the plan here.',
  'alt-moving': 'Another approach starts with every letter on the right and moves one letter at a time to the left. A frequency table per side tells when a letter leaves the right side entirely. It is linear too, but the tables must stay correct while they change.',
  'alt-prefix-suffix': 'Precomputing both count arrays fixes each side after one scan. The comparison loop then reads stored values and never edits them. This is the simplest approach that stays linear.',
  'select-prefix-suffix': 'The chosen approach is the prefix and suffix one. It runs in O(n) time with O(n) space, is easy to check line by line, and the algorithm trace shows exact values for every split.',
}

const plural = (count, word) => `${count} ${word}${count === 1 ? '' : 's'}`
const beat = (scene, narration, step = null) => ({ title: scene.title, narration, step })

function buildNarration(phase, step, s) {
  const snap = step.snapshot
  const n = s.length
  switch (phase) {
    case 'start':
      return `${WHY.start} The input has ${plural(n, 'letter')} and ${plural(Math.max(n - 1, 0), 'split point')}.`
    case 'prefix': {
      const i = snap.pos
      return `${WHY.prefix} Position ${i} holds "${s[i]}", and the prefix through it has ${plural(snap.left[i], 'distinct letter')}.`
    }
    case 'suffix': {
      const i = snap.pos
      return `${WHY.suffix} Position ${i} holds "${s[i]}", and the suffix from it has ${plural(snap.right[i], 'distinct letter')}.`
    }
    case 'compare': {
      const i = snap.pos
      const verdict = step.matched ? 'good' : 'not good'
      return `${WHY.compare} Split after position ${i}: the left side has ${plural(snap.left[i], 'distinct letter')} and the right side has ${plural(snap.right[i + 1], 'distinct letter')}, so the split is ${verdict}.`
    }
    case 'count':
      return `${WHY.count} Good splits so far: ${snap.good}.`
    default:
      return `${WHY.done} The answer for this input is ${snap.good}.`
  }
}

// Scene narration. Implementation scenes take their beats from the trace frames of one phase.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const id = scene.id
  const s = run.input.s
  const phase = BUILD_PHASE[id]
  if (phase) {
    const frames = run.frames.filter(frame => frame.phase === phase)
    if (!frames.length) return [beat(scene, `No split matches for this input. The running total stays at 0, so the final answer is ${run.result}.`)]
    return frames.map(step => beat(scene, buildNarration(phase, step, s), step))
  }
  if (TEXT[id]) return [beat(scene, TEXT[id])]
  return [beat(scene, scene.title)]
}
