// Greedy: always place the most frequent character that is not cooling down; a placed character waits k slots.
export const phases = [
  { id: 'init', label: 'Count', description: 'Count how often each character appears.' },
  { id: 'impossible', label: 'Impossible check', description: 'If the most frequent character needs more slots than exist, no arrangement is possible.' },
  { id: 'ready', label: 'Build heap', description: 'Every character with remaining copies is available to place.' },
  { id: 'cooldown_ready', label: 'Cooldown expires', description: 'A character whose wait has finished becomes available again.' },
  { id: 'placement', label: 'Place', description: 'Append the most frequent available character.' },
  { id: 'cooldown_set', label: 'Start cooldown', description: 'The placed character must wait k positions before its next copy.' },
  { id: 'fill_gap', label: 'Stuck', description: 'Nothing is available but copies still wait, so the spacing cannot be kept.' },
  { id: 'done', label: 'Complete', description: 'Return the rearranged string.' },
]

// Input: JSON text {"s": lowercase letters, "k": integer}. Official constraint (unverified here): 0 <= k <= len(s).
export function parseInput(text) {
  let parsed
  try {
    parsed = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Input must be JSON such as {"s":"aabb","k":2}.')
  }
  if (typeof parsed.s !== 'string' || !/^[a-z]+$/.test(parsed.s)) throw new Error('s must be a non-empty string of lowercase letters.')
  if (!Number.isInteger(parsed.k) || parsed.k < 0 || parsed.k > parsed.s.length) throw new Error('k must be an integer from 0 to len(s).')
  return { s: parsed.s, k: parsed.k }
}

const byPriority = (a, b) => b.count - a.count || (a.ch < b.ch ? -1 : a.ch > b.ch ? 1 : 0)

// Narration: each frame's `why` is built from that frame's own values. The first frame opens with the idea line.
const WHY = {
  init: f => `We do this step and repeat it until every position is filled or we get stuck. ${f.k <= 1
    ? `With k = ${f.k} any order already keeps equal letters far enough apart, so the check passes at once.`
    : 'First we count each letter, because the most frequent letter decides whether the spacing can work at all.'}`,
  impossible: f => `The most frequent letter appears ${f.freq[0].count} times, so it needs (${f.freq[0].count} − 1) × ${f.k} + 1 slots. That is more than the ${f.freq.reduce((t, e) => t + e.count, 0)} letters, so the loop stops and returns "".`,
  ready: f => `Every letter starts in the pool. The largest count is ${f.freq[0].count}, and the pool is kept sorted so the most frequent letter is placed first.`,
  cooldown_ready: f => `A letter's spacing wait ends at position ${f.result.length}, so it rejoins the pool. The pool is re-sorted by count, so the most frequent letter is picked next.`,
  placement: f => `Place '${f.placed}' because it has the most copies among the available letters. It goes at position ${f.result.length - 1}.`,
  cooldown_set: f => `'${f.placed}' still has copies, so it cannot return until position ${f.result.length + f.k - 1}. The spacing k = ${f.k} requires that gap.`,
  fill_gap: f => `The loop stops here because nothing is available at position ${f.result.length}, yet copies still wait. Spacing cannot be kept, so the answer is "".`,
  done: f => f.k <= 1
    ? `Nothing needs reordering when k = ${f.k}, so the answer is "${f.result}".`
    : `The loop stops here because nothing is left in the pool or the wait queue. The rearranged string is "${f.result}".`,
}
const explain = frame => ({ ...frame, why: (WHY[frame.phase] ?? (() => frame.message))(frame) })

export function buildTrace({ s, k }) {
  const frames = []
  const freq = new Map()
  for (const ch of s) freq.set(ch, (freq.get(ch) ?? 0) + 1)
  const frequencies = [...freq.entries()].map(([ch, count]) => ({ ch, count })).sort(byPriority)
  let result = ''
  let available = []
  let waiting = []
  const push = fields => frames.push(explain({
    result,
    k,
    freq: frequencies.map(entry => ({ ...entry })),
    available: available.map(item => ({ ...item })),
    waiting: waiting.map(item => ({ ...item })),
    ...fields,
  }))

  if (k <= 1) {
    push({ phase: 'init', activeLine: 2, message: `k = ${k}: any order satisfies the spacing, so return s.`,
      compare: { left: { label: 'k', value: k }, right: { label: 'Limit', value: 1 }, op: '<=', verdict: 'Spacing is trivially met, so s is returned.' } })
    result = s
    push({ phase: 'done', activeLine: 12, message: `Done: "${result}".` })
    return { input: { s, k }, result, frames }
  }

  push({ phase: 'init', activeLine: 3, message: `Counted ${freq.size} distinct characters in ${s.length} positions.` })
  const maxFreq = Math.max(...freq.values())
  const needed = (maxFreq - 1) * k + 1
  if (needed > s.length) {
    push({ phase: 'impossible', activeLine: 4,
      compare: { left: { label: 'Needed length', value: needed }, right: { label: 'Length of s', value: s.length }, op: '>', verdict: 'Too long for the spacing, so no arrangement exists.' },
      message: `(${maxFreq} − 1) × ${k} + 1 = ${needed} > ${s.length}: no arrangement, return "".` })
    return { input: { s, k }, result: '', frames }
  }
  available = frequencies.map(entry => ({ ...entry }))
  push({ phase: 'ready', activeLine: 5, message: `Max frequency ${maxFreq} fits: every character is available.` })

  while (available.length > 0 || waiting.length > 0) {
    if (waiting.length > 0 && waiting[0].readyAt <= result.length) {
      const item = waiting.shift()
      available.push({ ch: item.ch, count: item.count })
      available.sort(byPriority)
      push({ phase: 'cooldown_ready', activeLine: 8,
        compare: { left: { label: 'Ready at', value: item.readyAt }, right: { label: 'Position', value: result.length }, op: '<=', verdict: 'The wait is over, so the letter is available again.' },
        message: `'${item.ch}' finished its wait at position ${result.length}; it is available again.` })
    }
    if (available.length === 0) {
      push({ phase: 'fill_gap', activeLine: 9,
        message: `Nothing is available at position ${result.length}; copies still wait, so return "".` })
      return { input: { s, k }, result: '', frames }
    }
    const item = available.shift()
    result += item.ch
    push({ phase: 'placement', activeLine: 10, placed: item.ch,
      message: `Place '${item.ch}' at position ${result.length - 1} (${item.count} left before this).` })
    if (item.count > 1) {
      waiting.push({ ch: item.ch, count: item.count - 1, readyAt: result.length + k - 1 })
      push({ phase: 'cooldown_set', activeLine: 11, placed: item.ch,
        message: `'${item.ch}' may come back at position ${result.length + k - 1}.` })
    }
  }

  push({ phase: 'done', activeLine: 12, message: `Done: "${result}".` })
  return { input: { s, k }, result, frames }
}

export const code = [
  'FUNCTION rearrangeString(s, k)',
  '  IF k ≤ 1 THEN RETURN s',
  '  freq ← count of each character in s',
  '  IF (max(freq) − 1) × k + 1 > length(s) THEN RETURN ""',
  '  heap ← max-heap of (count, character) pairs',
  '  result ← empty; waiting ← empty queue',
  '  WHILE heap or waiting is not empty DO',
  '    IF front of waiting is ready at length(result) THEN push it onto heap',
  '    IF heap is empty THEN RETURN ""',
  '    take the most frequent character ch from heap and APPEND it to result',
  '    IF ch still has copies THEN enqueue ch with ready index length(result) + k − 1',
  '  RETURN join(result)',
]

export const python = `import heapq
from collections import Counter, deque

def rearrange_string(s, k):
    if k <= 1:
        return s
    freq = Counter(s)
    if (max(freq.values()) - 1) * k + 1 > len(s):
        return ""
    heap = [(-count, ch) for ch, count in freq.items()]
    heapq.heapify(heap)
    result = []
    waiting = deque()
    while heap or waiting:
        if waiting and waiting[0][0] <= len(result):
            heapq.heappush(heap, waiting.popleft()[1])
        if not heap:
            return ""
        neg, ch = heapq.heappop(heap)
        result.append(ch)
        if neg + 1 < 0:
            waiting.append((len(result) + k - 1, (neg + 1, ch)))
    return "".join(result)`

// Pseudocode line -> Python line (the Python listing starts with two import lines and a blank line).
export const pythonLineMap = { 1: 4, 2: 5, 3: 7, 4: 8, 5: 10, 6: 12, 7: 14, 8: 15, 9: 17, 10: 19, 11: 21, 12: 23 }
