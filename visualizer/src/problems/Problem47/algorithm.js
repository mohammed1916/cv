export const legacyCode = [
  'def permuteUnique(nums):',
  '    nums = sorted(nums)',
  '    result, path = [], []',
  '    used = [False] * len(nums)',
  '    def backtrack():',
  '        if len(path) == len(nums):',
  '            result.append(path[:])',
  '            return',
  '        for i in range(len(nums)):',
  '            if used[i]:',
  '                continue',
  '            if i > 0 and nums[i] == nums[i - 1] and not used[i - 1]:',
  '                continue',
  '            path.append(nums[i]); used[i] = True',
  '            backtrack()',
  '            path.pop(); used[i] = False',
  '    backtrack()',
  '    return result',
].map((text, index) => ({ line: index + 1, text }));
export const linePatterns = { 2: 'init', 7: 'result', 11: 'skip', 13: 'skip', 14: 'add', 16: 'remove', 18: 'done' };
export const TRACE_LIMIT = 12000;

export function buildPermutations(values) {
  let input;
  try { input = JSON.parse(values.nums); } catch { throw new Error('Enter an integer array, such as [1,1,2].'); }
  if (!Array.isArray(input) || input.length < 1 || input.length > 8 || input.some(n => !Number.isInteger(n) || n < -10 || n > 10)) throw new Error('Use 1–8 integers, each between -10 and 10.');
  const nums = [...input].sort((a, b) => a - b), results = [], frames = [], path = [], used = Array(nums.length).fill(false);
  let eventCount = 0;
  const push = (activeLine, candidate, message) => {
    eventCount++;
    if (frames.length < TRACE_LIMIT || activeLine === 18) frames.push({ activeLine, candidate, phase: linePatterns[activeLine], path: [...path], resultCount: results.length, message });
  };
  push(2, -1, 'Sort the values so equal copies are adjacent. Each copy keeps its own index.');
  function backtrack() {
    if (path.length === nums.length) {
      results.push(path.map(index => nums[index]));
      push(7, -1, `Save unique permutation #${results.length}.`);
      return;
    }
    for (let i = 0; i < nums.length; i++) {
      if (used[i]) { push(11, i, `Index ${i} is already in the path: skip it.`); continue; }
      if (i > 0 && nums[i] === nums[i - 1] && !used[i - 1]) {
        push(13, i, `Skip copy [${i}]: equal copy [${i - 1}] is unused. Taking this one first would repeat the same branch.`);
        continue;
      }
      path.push(i); used[i] = true;
      push(14, i, `Choose ${nums[i]} from index ${i}. Equal copies are allowed when the earlier copy is already used.`);
      backtrack();
      path.pop(); used[i] = false;
      push(16, i, `Undo index ${i}: remove its last path entry and make it available again.`);
    }
  }
  backtrack();
  push(18, -1, `Return all ${results.length} unique permutations.`);
  return { input: { nums: input }, nums, results, frames, eventCount, truncated: eventCount > TRACE_LIMIT + 1 };
}

// ---- Permutations II: workspace contract ----
// The legacy story above (buildPermutations, legacyCode, linePatterns) is kept for the
// PermutationStory view and its narrative tests. The workspace uses the definitions below.

export const phases = [
  { id: 'init', label: 'Start', description: 'Sort the values so equal copies sit next to each other; every position starts unused.' },
  { id: 'skip-used', label: 'Skip used', description: 'This position is already in the path, so it cannot be chosen again.' },
  { id: 'skip-copy', label: 'Skip copy', description: 'An equal copy before this one is unused. Taking this copy first would repeat an earlier branch.' },
  { id: 'choose', label: 'Choose', description: 'Mark the position used, append its value, and recurse for the next depth.' },
  { id: 'record', label: 'Record', description: 'The path uses every position, so store a copy of it.' },
  { id: 'unchoose', label: 'Undo choice', description: 'Remove the value and mark the position unused so the next choice can be tried.' },
  { id: 'done', label: 'Complete', description: 'Every distinct permutation has been recorded.' },
]

// Visual limit (not a solver limit): the step-by-step trace is drawn for up to six values.
export const VISUAL_LIMIT = 6

// Official constraints: 1 <= nums.length <= 8 and -10 <= nums[i] <= 10.
export function parseInput(text) {
  let value = text
  if (typeof value === 'string') {
    try { value = JSON.parse(value) } catch { throw new Error('Use a JSON array of integers, such as [1,1,2].') }
  }
  if (!Array.isArray(value) || value.length < 1 || value.length > 8) throw new Error('Use an array of 1 to 8 integers.')
  if (value.some(v => !Number.isInteger(v) || v < -10 || v > 10)) throw new Error('Values are integers from -10 to 10.')
  return value
}

// Unrestricted solver: the same backtracking rule as the trace, without frames.
export function solvePermuteUnique(values) {
  const nums = [...values].sort((a, b) => a - b)
  const result = []
  const used = Array(nums.length).fill(false)
  const path = []
  const backtrack = () => {
    if (path.length === nums.length) { result.push([...path]); return }
    for (let i = 0; i < nums.length; i++) {
      if (used[i]) continue
      if (i > 0 && nums[i] === nums[i - 1] && !used[i - 1]) continue
      used[i] = true
      path.push(nums[i])
      backtrack()
      path.pop()
      used[i] = false
    }
  }
  backtrack()
  return result
}

export function buildTrace(values) {
  if (values.length > VISUAL_LIMIT) {
    throw new Error(`Visual limit: the step-by-step trace shows at most ${VISUAL_LIMIT} values. The solver itself has no such limit.`)
  }
  const nums = [...values].sort((a, b) => a - b)
  const n = nums.length
  const result = []
  const used = Array(n).fill(false)
  const path = []
  const frames = []
  // Frames copy the path and used flags; results are referenced by count because a
  // recorded permutation is never edited afterwards.
  // Each reason is written from this frame's own values (position, value, path, count).
  const whyFor = fields => {
    const i = fields.index, v = fields.value
    switch (fields.phase) {
      case 'init': return `Sorting gives [${nums.join(', ')}], so equal values sit side by side and can be compared with their neighbour.`
      case 'skip-used': return `Position ${i} (value ${v}) is already in the path, so it cannot be placed again in this permutation.`
      case 'skip-copy': return `Position ${i} holds ${v}, and the equal copy at ${i - 1} is still unused. Taking this copy first would repeat the branch that starts with that copy.`
      case 'choose': return `Placing value ${v} from position ${i} gives path [${path.join(', ')}] with ${path.length} of ${n} values placed, so the search goes one level deeper.`
      case 'record': return `The path [${path.join(', ')}] uses all ${n} positions, so it is distinct permutation #${result.length}.`
      case 'unchoose': return `Removing ${v} frees position ${i} so the next branch at this depth can use it.`
      case 'done': return `Every choice has been explored, so the ${result.length} recorded permutations are all the distinct orderings.`
      default: return ''
    }
  }
  // Each comparison checks two values the code reads; null for frames that compare nothing.
  const compareFor = fields => {
    const i = fields.index
    if (fields.phase === 'skip-used') return { left: { label: `used[${i}]`, value: true }, right: { label: 'Unused', value: false }, op: '===', verdict: 'It is already used, so skip it.' }
    if (fields.phase === 'skip-copy') return { left: { label: `used[${i - 1}]`, value: used[i - 1] }, right: { label: 'Needed to skip', value: false }, op: '===', verdict: 'The earlier equal copy is unused, so skip this one.' }
    if (fields.phase === 'record') return { left: { label: 'Path length', value: path.length }, right: { label: 'Values to place', value: n }, op: '===', verdict: 'The path is complete.' }
    return null
  }
  const push = fields => frames.push({ ...fields, path: [...path], used: [...used], found: result.length, why: whyFor(fields), compare: compareFor(fields) })

  push({ phase: 'init', index: -1, value: null, activeLine: 2,
    message: `Sorted: [${nums.join(', ')}]. Equal values are adjacent and every position is unused.` })

  function backtrack() {
    if (path.length === n) {
      result.push([...path])
      push({ phase: 'record', index: -1, value: null, activeLine: 5,
        message: `Record permutation #${result.length}: [${path.join(', ')}].` })
      return
    }
    for (let i = 0; i < n; i++) {
      if (used[i]) {
        push({ phase: 'skip-used', index: i, value: nums[i], activeLine: 7,
          message: `Position ${i} (value ${nums[i]}) is already in the path.` })
        continue
      }
      if (i > 0 && nums[i] === nums[i - 1] && !used[i - 1]) {
        push({ phase: 'skip-copy', index: i, value: nums[i], activeLine: 8,
          message: `Skip position ${i}: the equal copy at ${i - 1} is unused, so taking this copy first would repeat that branch.` })
        continue
      }
      used[i] = true
      path.push(nums[i])
      push({ phase: 'choose', index: i, value: nums[i], activeLine: 9,
        message: `Choose position ${i} (value ${nums[i]}); the path is [${path.join(', ')}].` })
      backtrack()
      path.pop()
      used[i] = false
      push({ phase: 'unchoose', index: i, value: nums[i], activeLine: 11,
        message: `Undo position ${i}: remove ${nums[i]} and mark that position unused.` })
    }
  }

  backtrack()
  push({ phase: 'done', index: -1, value: null, activeLine: 13, message: `Done: ${result.length} distinct permutations.` })
  return { input: values, sorted: nums, result, frames }
}

export const code = [
  'FUNCTION permuteUnique(nums)',
  '  sort nums so equal values are adjacent',
  '  result ← empty list; path ← empty; used[i] ← false for every i',
  '  FUNCTION backtrack()',
  '    IF length(path) = length(nums) THEN ADD a copy of path TO result, then RETURN',
  '    FOR i FROM 0 TO length(nums) − 1',
  '      IF used[i] THEN CONTINUE',
  '      IF i > 0 AND nums[i] = nums[i−1] AND NOT used[i−1] THEN CONTINUE',
  '      used[i] ← true; APPEND nums[i] TO path',
  '      backtrack()',
  '      REMOVE the last value FROM path; used[i] ← false',
  '  backtrack()',
  '  RETURN result',
]

export const python = `def permute_unique(nums):
    nums = sorted(nums)
    used = [False] * len(nums)
    path = []
    result = []
    def backtrack():
        if len(path) == len(nums):
            result.append(list(path))
            return
        for i in range(len(nums)):
            if used[i]:
                continue
            if i > 0 and nums[i] == nums[i - 1] and not used[i - 1]:
                continue
            used[i] = True
            path.append(nums[i])
            backtrack()
            path.pop()
            used[i] = False
    backtrack()
    return result`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 6, 5: 8, 6: 10, 7: 11, 8: 13, 9: 15, 10: 17, 11: 18, 12: 20, 13: 21 }
