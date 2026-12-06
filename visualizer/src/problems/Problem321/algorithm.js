// For each split of k digits between the two arrays: keep the largest subsequence of each side
// with a monotonic stack, merge the two picks greedily, and keep the best merged candidate.
export const phases = [
  { id: 'init', label: 'Start', description: 'Start with an empty best answer and enumerate every valid number of digits taken from nums1.' },
  { id: 'choose', label: 'Pick subsequences', description: 'For this split, keep the largest subsequence of each array with the required length, using a monotonic stack.' },
  { id: 'merge', label: 'Merge', description: 'Merge the two picks. At each step take from the side whose remaining suffix is lexicographically larger.' },
  { id: 'compare', label: 'Compare with best', description: 'Keep the merged candidate only if it is lexicographically larger than the best so far.' },
  { id: 'done', label: 'Complete', description: 'Return the best candidate.' },
]

// Input is JSON: { "nums1": [digits], "nums2": [digits], "k": number }.
export function parseInput(text) {
  let data
  try {
    data = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Use { "nums1": [digits], "nums2": [digits], "k": number }.')
  }
  if (!data || !Array.isArray(data.nums1) || !Array.isArray(data.nums2) || !Number.isInteger(data.k)) {
    throw new Error('Use { "nums1": [digits], "nums2": [digits], "k": number }.')
  }
  if (![...data.nums1, ...data.nums2].every(digit => Number.isInteger(digit) && digit >= 0 && digit <= 9)) {
    throw new Error('nums1 and nums2 must contain digits from 0 through 9.')
  }
  if (data.k < 0 || data.k > data.nums1.length + data.nums2.length) {
    throw new Error('k must be between 0 and nums1.length + nums2.length.')
  }
  return { nums1: [...data.nums1], nums2: [...data.nums2], k: data.k }
}

// Largest subsequence of length `count`, built with a monotonic stack.
export function pickMax(nums, count) {
  const stack = []
  let drop = nums.length - count
  for (const digit of nums) {
    while (drop > 0 && stack.length > 0 && stack[stack.length - 1] < digit) {
      stack.pop()
      drop -= 1
    }
    stack.push(digit)
  }
  return stack.slice(0, count)
}

// True when the remaining suffix a[i..] is lexicographically larger than b[j..], so a's digit goes next.
export function takeFromFirst(a, i, b, j) {
  while (i < a.length && j < b.length && a[i] === b[j]) {
    i += 1
    j += 1
  }
  return j === b.length || (i < a.length && a[i] > b[j])
}

// Same stack as pickMax, but records each digit's event so a scene can replay it: push, pop (the popped digit), or skip.
export function pickEvents(nums, count) {
  const events = []
  const stack = []
  let drop = nums.length - count
  nums.forEach((digit, index) => {
    while (drop > 0 && stack.length > 0 && stack[stack.length - 1] < digit) {
      const popped = stack.pop()
      events.push({ index, digit, action: 'pop', popped })
      drop -= 1
    }
    stack.push(digit)
    events.push({ index, digit, action: 'push' })
  })
  return events
}

export function mergeWithSources(a, b) {
  const merged = []
  const sources = []
  let i = 0
  let j = 0
  while (i < a.length || j < b.length) {
    if (takeFromFirst(a, i, b, j)) {
      merged.push(a[i])
      sources.push(1)
      i += 1
    } else {
      merged.push(b[j])
      sources.push(2)
      j += 1
    }
  }
  return { merged, sources }
}

export function buildTrace(input) {
  const { nums1, nums2, k } = input
  const frames = []
  let best = []
  const snapshot = fields => ({ nums1: [...nums1], nums2: [...nums2], k, best: [...best], ...fields })

  frames.push(snapshot({ phase: 'init', activeLine: 2, take1: null, take2: null, chosen1: [], chosen2: [], candidate: null, sources: [],
    replacesBest: false, why: 'Each split of k digits between the two arrays gives a different candidate, so every valid split must be tried.',
    message: `Build the largest ${k}-digit sequence by trying every valid split.` }))

  const start = Math.max(0, k - nums2.length)
  const end = Math.min(k, nums1.length)
  for (let take1 = start; take1 <= end; take1 += 1) {
    const take2 = k - take1
    const chosen1 = pickMax(nums1, take1)
    const chosen2 = pickMax(nums2, take2)
    frames.push(snapshot({ phase: 'choose', activeLine: 4, take1, take2, chosen1: [...chosen1], chosen2: [...chosen2], candidate: null, sources: [],
      pick1: pickEvents(nums1, take1), pick2: pickEvents(nums2, take2),
      replacesBest: false, why: `With ${take1} digits from nums1 and ${take2} from nums2, the largest sequence on each side is found first, and the stack keeps the larger digits earlier.`,
      message: `Split ${take1} from nums1 and ${take2} from nums2. Each side keeps its largest subsequence (monotonic stack).` }))

    const { merged, sources } = mergeWithSources(chosen1, chosen2)
    frames.push(snapshot({ phase: 'merge', activeLine: 6, take1, take2, chosen1: [...chosen1], chosen2: [...chosen2], candidate: [...merged],
      sources: [...sources], replacesBest: false,
      why: `The two picks keep their own digit order. The merge takes each next digit from the side whose remaining digits are larger, so the result stays as large as possible.`,
      message: `Merge the picks: candidate ${merged.join('')}.` }))

    const previousBest = best.join('')
    const candidateText = merged.join('')
    const replacesBest = best.length === 0 || candidateText > previousBest
    if (replacesBest) best = [...merged]
    frames.push(snapshot({ phase: 'compare', activeLine: 7, take1, take2, chosen1: [...chosen1], chosen2: [...chosen2], candidate: [...merged],
      sources: [...sources], replacesBest,
      compare: { left: { label: 'candidate', value: candidateText }, right: { label: 'best', value: previousBest || 'empty' }, op: '>', verdict: replacesBest ? 'candidate wins' : 'best stays' },
      why: replacesBest ? `The candidate ${candidateText} is larger than the best ${previousBest || 'empty'} (or there was no best yet), so it is kept.` : `The candidate ${candidateText} is not larger than the best ${previousBest}, so the best stays.`,
      message: replacesBest ? `Candidate ${merged.join('')} is larger, so it becomes the best answer.` : `Best ${best.join('')} stays larger than candidate ${merged.join('')}.` }))
  }

  frames.push(snapshot({ phase: 'done', activeLine: 8, take1: null, take2: null, chosen1: [], chosen2: [], candidate: null, sources: [],
    replacesBest: false, why: 'Every valid split has been compared, so the largest candidate found is the answer.', message: `All splits are checked. The maximum number is ${best.join('') || 'empty'}.` }))
  return { input, result: [...best], frames }
}

export const code = [
  'FUNCTION maxNumber(nums1, nums2, k)',
  '  best ← empty list',
  '  FOR take1 FROM max(0, k − len(nums2)) TO min(k, len(nums1))',
  '    a ← pickMax(nums1, take1)      // monotonic stack',
  '    b ← pickMax(nums2, k − take1)',
  '    candidate ← merge(a, b)        // take the larger remaining suffix',
  '    best ← max(best, candidate)',
  '  RETURN best',
]

// Helpers follow maxNumber so the line numbers of maxNumber match the pseudocode lines.
export const python = `def max_number(nums1, nums2, k):
    best = []
    for take1 in range(max(0, k - len(nums2)), min(k, len(nums1)) + 1):
        a = pick_max(nums1, take1)
        b = pick_max(nums2, k - take1)
        candidate = merge(a, b)
        best = max(best, candidate)
    return best

def pick_max(nums, count):
    stack = []
    drop = len(nums) - count
    for digit in nums:
        while drop > 0 and stack and stack[-1] < digit:
            stack.pop()
            drop -= 1
        stack.append(digit)
    return stack[:count]

def take_from_first(a, i, b, j):
    while i < len(a) and j < len(b) and a[i] == b[j]:
        i += 1
        j += 1
    return j == len(b) or (i < len(a) and a[i] > b[j])

def merge(a, b):
    out = []
    i = 0
    j = 0
    while i < len(a) or j < len(b):
        if take_from_first(a, i, b, j):
            out.append(a[i])
            i += 1
        else:
            out.append(b[j])
            j += 1
    return out`

export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8 }
