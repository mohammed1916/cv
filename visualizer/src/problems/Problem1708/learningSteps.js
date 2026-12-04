// Pure JS (no JSX): narration for every guided scene, the authored edge inputs, and the edge checks.
// Implementation beats are built from the same trace frames that drive the walkthrough.

// Authored inputs (not taken from any statement). Each edge id names a requirement scene that it demonstrates.
export const edgeExamples = [
  { id: 'edge-whole-array', label: 'Window is the whole array', input: '{"nums":[4,10,2],"k":3}' },
  { id: 'edge-window-one', label: 'Window of length one', input: '{"nums":[6,3,9,1],"k":1}' },
  { id: 'edge-single-value', label: 'Single value', input: '{"nums":[7],"k":1}' },
  { id: 'edge-first-start-best', label: 'Best window at the front', input: '{"nums":[50,20,40,10,30],"k":4}' },
  { id: 'edge-last-start-best', label: 'Best window at the last legal start', input: '{"nums":[1,2,3,8,9],"k":2}' },
  { id: 'long-run', label: 'Long run: 12 values', input: '{"nums":[14,3,27,8,19,40,6,31,12,25,4,18],"k":5}' },
]

// True when the run's input is the case named by an edge scene id.
export function edgeMatches(id, run) {
  const { nums, k } = run.input
  const best = run.frames.at(-1).start
  switch (id) {
    case 'edge-whole-array': return k === nums.length
    case 'edge-window-one': return k === 1
    case 'edge-single-value': return nums.length === 1
    case 'edge-first-start-best': return best === 0
    case 'edge-last-start-best': return best === nums.length - k
    default: return false
  }
}

const STATIC = {
  'problem-input-output': [
    'The input is an array of distinct integers and a window length k. The output is the contiguous window of length k that is lexicographically largest.',
    'Lexicographically largest means the window that comes last in dictionary order when windows are compared element by element, so a larger first value wins.',
  ],
  'problem-candidates': [
    'A candidate is any contiguous window of exactly k values. Its start index is the position of its first value.',
    'Each start from 0 to n minus k gives exactly one candidate, so the answer is one of those windows.',
  ],
  'req-window-length': [
    'Every candidate answer is a contiguous window with exactly k values, so no window can be shorter or longer.',
    'Taking k values from a start index gives one candidate, and moving the start by one gives the next candidate.',
  ],
  'req-legal-starts': [
    'A window starting at index i needs k values, so the legal starts run from 0 to n minus k.',
    'A start beyond n minus k would run past the end of the array, so those positions are never candidates.',
  ],
  'req-distinct-values': [
    'The values are distinct, so two different windows cannot tie on their first value.',
    'That means the first value alone is enough to decide which of two windows is larger.',
  ],
  'req-lex-compare': [
    'Two windows are compared from left to right, and the first position where they differ decides which one is larger.',
    'With distinct values that first position is always the first element of each window.',
  ],
  'edge-whole-array': [
    'When k equals the array length, the only legal start is index 0, so the answer is the whole array.',
    'No comparison between windows is needed in that case, because there is only one candidate.',
  ],
  'edge-window-one': [
    'When k is 1, each window is a single value, so the largest window is the largest value.',
    'The scan still checks each legal start, and the stored start ends at the position of the maximum.',
  ],
  'edge-single-value': [
    'With one value and k equal to 1, there is one start and one window.',
    'The answer is that value, and the loop over later starts runs zero times.',
  ],
  'edge-first-start-best': [
    'When the largest first value is at index 0, the scan keeps index 0 because no later start beats it.',
    'The answer begins at the front even though other windows exist.',
  ],
  'edge-last-start-best': [
    'When the largest first value sits at the last legal start, the stored index changes only at that last start.',
    'So the final comparison in the scan decides the whole answer.',
  ],
  'idea-first-value': [
    'The answer is decided by the first element of each candidate window.',
    'Only the value at each start matters for the first comparison, so the question becomes which legal start holds the largest value.',
  ],
  'idea-only-starts': [
    'Each legal start gives exactly one window, so there are n minus k plus one candidates to consider.',
    'You do not need to build every window; tracking the start with the best first value is enough.',
  ],
  'idea-keep-best': [
    'Scan the starts from left to right and keep the index of the best start so far.',
    'When a later start has a larger first value, it replaces the stored index, and at the end k values are sliced from that index.',
  ],
  'alt-compare-all': [
    'Build every window and compare whole windows against the best one found so far.',
    'This is correct, but each comparison can read up to k values, so the total work grows with n times k.',
  ],
  'alt-sort-starts': [
    'Sort the legal starts by their first values, largest first, and take the first start in that order.',
    'This is correct, but sorting costs n log n for a question that one pass over the starts already answers.',
  ],
  'alt-linear-scan': [
    'Keep one best index and visit each legal start once.',
    'Each start costs one comparison of first values, so the total work is linear and the extra storage is one index.',
  ],
  'select-linear-scan': [
    'Choose the linear scan. Distinct values make the first element decisive, so one comparison per start is enough.',
    'The window is sliced once at the end, which gives the answer without building the other windows.',
  ],
}

const WINDOW = (nums, start, k) => `[${nums.slice(start, start + k).join(', ')}]`

function buildBeats(id, run) {
  const { nums, k } = run.input
  const frames = run.frames
  if (id === 'build-start') {
    const first = frames.find(f => f.phase === 'start')
    return [{
      title: 'Start with index 0',
      narration: `Take the window at index 0: ${WINDOW(nums, 0, k)}. Its first value is ${nums[0]}, so index 0 is the best start so far. A later start can only replace it by having a larger first value.`,
      step: first,
    }]
  }
  if (id === 'build-compare') {
    const compares = frames.filter(f => f.phase === 'compare')
    if (!compares.length) return [{
      title: 'No later starts',
      narration: 'With k equal to the array length there is only one legal start, so the loop runs zero times. Nothing is compared, and the stored index stays at 0. The next beat reports the answer.',
    }]
    return compares.map(f => {
      const i = f.start
      const best = f.snapshot.best
      const verdict = f.better
        ? `${nums[i]} is larger than ${nums[best]}, so the stored index moves from ${best} to ${i}.`
        : `${nums[i]} is not larger than ${nums[best]}, so the stored index stays at ${best}.`
      return {
        title: `Compare start ${i}`,
        narration: `Candidate start ${i} begins with ${nums[i]}, and the stored best start ${best} begins with ${nums[best]}. ${verdict} Only the first values are compared because the values are distinct.`,
        step: f,
      }
    })
  }
  if (id === 'build-done') {
    const done = frames.find(f => f.phase === 'done')
    return [{
      title: 'Report the window',
      narration: `The scan is finished and the best start is ${done.start}. Slicing k values from that index gives ${WINDOW(nums, done.start, k)}. No other legal start has a larger first value, so this is the answer.`,
      step: done,
    }]
  }
  return []
}

// Each scene yields one or more beats. Static scenes need no run; implementation scenes need the run's frames.
export function getLearningSteps({ scene, run }) {
  const id = scene?.id
  if (id === 'build-start' || id === 'build-compare' || id === 'build-done') {
    if (!run) return []
    return buildBeats(id, run)
  }
  const lines = STATIC[id]
  if (!lines) return []
  return [{ title: scene.title, narration: lines.join(' ') }]
}
