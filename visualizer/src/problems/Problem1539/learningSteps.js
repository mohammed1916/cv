// Narration for the guided story. Pure JavaScript: no rendering here.
// Every number in a beat comes from the input run or from the edge example it describes.
import { buildTrace } from './algorithm.js'

// One authored input per edge scene. Each is chosen to show exactly one requirement or edge case.
export const EDGE_EXAMPLES = {
  'edge-before-first': { arr: [4, 5, 9], k: 2 },
  'edge-after-last': { arr: [1, 2, 6], k: 4 },
  'edge-single-gap': { arr: [1, 3], k: 1 },
  'edge-single-entry': { arr: [7], k: 3 },
  'edge-large-k': { arr: [2, 5, 9, 10, 20], k: 12 },
}

// Inputs offered in the form. Authored for this site; none is taken from a statement.
export const EXAMPLES = [
  { label: 'Missing before the first entry', input: EDGE_EXAMPLES['edge-before-first'] },
  { label: 'Answer past the last entry', input: EDGE_EXAMPLES['edge-after-last'] },
  { label: 'One gap of size one', input: EDGE_EXAMPLES['edge-single-gap'] },
  { label: 'Single entry', input: EDGE_EXAMPLES['edge-single-entry'] },
  { label: 'k past the gaps before the last entry', input: EDGE_EXAMPLES['edge-large-k'] },
  { label: 'Long run: 12 entries with gaps', input: { arr: [3, 4, 8, 11, 12, 15, 19, 23, 24, 30, 31, 40], k: 9 } },
]

const IMPLEMENTATION_PHASE = {
  'impl-start': 'start',
  'impl-inspect': 'inspect',
  'impl-update': 'update',
  'impl-done': 'done',
}

const one = (title, ...sentences) => [{ title, narration: sentences.join(' ') }]

const gapBefore = (arr, index) => arr[index] - (index + 1)

function edgeBeats(scene) {
  const { arr, k } = EDGE_EXAMPLES[scene.id]
  const { result } = buildTrace(EDGE_EXAMPLES[scene.id])
  const last = arr.at(-1)
  if (scene.id === 'edge-before-first') return one(scene.title,
    `The first entry is ${arr[0]}, so ${gapBefore(arr, 0)} positive integers sit below it and none of them is in arr.`,
    `That count is already at least k = ${k}, so the answer lies below the first entry.`,
    `No array value lies below the answer, so the answer is 0 + ${k} = ${result}.`)
  if (scene.id === 'edge-after-last') return one(scene.title,
    `The last entry is ${last}, and only ${gapBefore(arr, arr.length - 1)} positive integers are missing before it.`,
    `Since that is less than k = ${k}, the answer is larger than ${last}.`,
    `All ${arr.length} entries lie below the answer, so the answer is ${arr.length} + ${k} = ${result}.`)
  if (scene.id === 'edge-single-gap') return one(scene.title,
    `The only gap is the number 2, which sits between the entries ${arr[0]} and ${arr[1]}.`,
    `The count at index 1 is ${arr[1]} - 2 = ${gapBefore(arr, 1)}, which reaches k = ${k} exactly there.`,
    `One array value lies below the answer, so the answer is 1 + ${k} = ${result}.`)
  if (scene.id === 'edge-single-entry') return one(scene.title,
    `The single entry ${arr[0]} has ${gapBefore(arr, 0)} positive integers below it, and all of them are missing.`,
    `That is more than k = ${k}, so the answer is one of the values below ${arr[0]}.`,
    `No array value lies below the answer, so the answer is 0 + ${k} = ${result}.`)
  // edge-large-k
  const counts = arr.map((_, i) => gapBefore(arr, i))
  return one(scene.title,
    `The gap counts before each entry are ${counts.join(', ')}.`,
    `The first count that reaches k = ${k} is at index 4, because the count at index 3 is still ${counts[3]}.`,
    `Four array values lie below the answer, so the answer is 4 + ${k} = ${result}.`)
}

function implementationBeats(scene, run) {
  const phase = IMPLEMENTATION_PHASE[scene.id]
  const { arr, k } = run.input
  return run.frames.filter(frame => frame.phase === phase).map(frame => {
    const { lo, hi, mid, missing } = frame.snapshot
    let narration
    if (phase === 'start') narration = `The window starts as lo = 0 and hi = ${arr.length}, so it covers indices 0 to ${arr.length - 1}. We are looking for the first index whose missing count reaches k = ${k}. Nothing is inspected yet, so this step only sets the range.`
    else if (phase === 'inspect') narration = `Take the middle index mid = ${mid}, which holds ${arr[mid]}. Its missing count is ${arr[mid]} - (${mid} + 1) = ${missing}. ${missing < k ? `${missing} is less than k = ${k}, so the boundary lies to the right.` : `${missing} is at least k = ${k}, so index ${mid} is a candidate.`}`
    else if (phase === 'update') narration = missing < k
      ? `Because ${missing} < ${k}, the answer lies after index ${mid}. Setting lo = mid + 1 = ${lo} keeps the right half [${lo}, ${hi}).`
      : `Because ${missing} >= ${k}, index ${mid} may be the first index that reaches k. Setting hi = mid = ${hi} keeps the left half [${lo}, ${hi}).`
    else narration = `The loop ends with lo = hi = ${run.result - k}, so that many array values lie below the answer. The answer is lo + k = ${run.result - k} + ${k} = ${run.result}.`
    return { title: scene.title, narration, step: frame }
  })
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const id = scene.id
  if (IMPLEMENTATION_PHASE[id]) return implementationBeats(scene, run)
  if (EDGE_EXAMPLES[id]) return edgeBeats(scene)
  const { arr, k } = run.input
  const counts = arr.map((_, i) => gapBefore(arr, i))
  const last = arr.at(-1)
  const gapBeforeLast = gapBefore(arr, arr.length - 1)
  switch (id) {
    case 'input-output': return one(scene.title,
      'You receive arr, a list of distinct positive integers in strictly increasing order, and a number k.',
      `Here arr has ${arr.length} entries and k = ${k}.`,
      'The output is the k-th positive integer that does not appear in arr.')
    case 'expected-answer': return one(scene.title,
      'Write the positive integers 1, 2, 3 and so on, and cross out every value that is in arr.',
      'The answer is the k-th number that is still uncrossed.',
      `For this input the answer is ${run.result}.`)
    case 'req-strictly-increasing': return one(scene.title,
      'Each entry must be larger than the one before it, so no value repeats.',
      'That order makes the count of gaps grow steadily from left to right.',
      'The parser rejects any list that breaks this rule.')
    case 'req-positive-values': return one(scene.title,
      'Only positive integers can be missing, so the candidates are 1, 2, 3 and upward.',
      'Every entry is at least 1, so the first candidate is always 1.',
      'Zero and negative numbers are never counted.')
    case 'req-k-positive': return one(scene.title,
      'k is at least 1, so the answer is always a positive integer.',
      'k is the position of the answer among the missing values: k = 1 means the first missing number.',
      `This input uses k = ${k}, which means the ${k}-th missing number.`)
    case 'req-answer-may-pass-array': return one(scene.title,
      `The missing count before the last entry is ${last} - ${arr.length} = ${gapBeforeLast}.`,
      `If that count is below k = ${k}, the answer is larger than every entry.`,
      gapBeforeLast < k ? 'For this input it is, so the answer lies past the last entry.' : 'For this input it is not, so the answer lies at or before the last entry.')
    case 'intuition-count-before': return one(scene.title,
      'For an entry at index i, arr[i] - (i + 1) counts the positive integers missing below arr[i].',
      `The counts for this input are ${counts.join(', ')}.`,
      'Each count tells you how many gaps lie before that entry.')
    case 'intuition-monotone': return one(scene.title,
      'Moving from index i to i + 1 adds one to the index, but at least one to the value, because the values strictly increase.',
      'So the count arr[i] - (i + 1) never goes down as i grows.',
      'That steady growth is what lets us search over the index.')
    case 'intuition-boundary': return one(scene.title,
      'We want the first index whose count reaches k.',
      'Every index before that point has a smaller count, and every index from it onward has a count of at least k.',
      'That split point is a boundary, and binary search can find it.')
    case 'intuition-answer-formula': return one(scene.title,
      'Suppose the boundary is at index lo, so exactly lo array values lie below the answer.',
      'The answer is then those lo values plus k missing values, which is lo + k.',
      `For this input that gives ${run.result}.`)
    case 'alt-enumerate': return one(scene.title,
      'Start at 1 and count upward, skipping every number that appears in arr.',
      'Stop when you have counted k numbers that were not skipped.',
      'It is simple, but its time grows with the answer, which can be far larger than the array.')
    case 'alt-linear-scan': return one(scene.title,
      'Walk the entries from left to right and compute arr[i] - (i + 1) at each index.',
      'Stop at the first index whose count reaches k, and use that index as lo.',
      'This is correct and takes O(n) time, but a binary search needs only about log n inspections.')
    case 'alt-binary-search': return one(scene.title,
      'Binary search the same boundary: test the middle index and discard the half that cannot hold the first index with count k.',
      'Each test halves the window, so about log2(n) tests are enough.',
      'The answer is then lo + k with no further work.')
    case 'select-binary-search': return one(scene.title,
      'Choose binary search, because the counts never decrease and the boundary is all we need.',
      'It inspects about log2(n) positions instead of all n of them.',
      'It keeps only lo and hi, so its extra space is O(1).')
    default: return one(scene.title, scene.title)
  }
}
