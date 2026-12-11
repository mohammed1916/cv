const MAX_N = 6

function lookup(lines, text) {
  const index = lines.findIndex(line => line.text.includes(text))
  if (index < 0) throw new Error(`Missing trace line: ${text}`)
  return index + 1
}

export function parseInput(text) {
  const input = JSON.parse(text)
  if (!input || typeof input !== 'object' || Array.isArray(input)) throw new Error('Use an object with nums and pre.')
  const { nums, pre } = input
  if (!Array.isArray(nums) || nums.length < 1 || nums.length > MAX_N) throw new Error(`nums has 1 to ${MAX_N} entries.`)
  const sorted = [...nums].sort((a, b) => a - b)
  if (sorted.some((v, i) => v !== i)) throw new Error('nums must be a permutation of 0 to n minus 1.')
  if (!Array.isArray(pre) || pre.length < 1) throw new Error('pre lists at least one prefix length.')
  const unique = new Set(pre)
  if (unique.size !== pre.length || pre.some(len => !Number.isInteger(len) || len < 1 || len > nums.length)) {
    throw new Error('Each pre entry is a distinct length from 1 to n.')
  }
  return { nums, pre }
}

export function buildTrace({ nums, pre }) {
  const L = text => lookup(code, text)
  const P = text => lookup(pyLines, text)
  const n = nums.length
  const target = Array.from({ length: n }, (_, i) => i)
  const key = a => a.join(',')
  const frames = []
  const dist = new Map([[key(nums), 0]])
  const queue = [nums]
  const sameAsTarget = key(nums) === key(target)
  frames.push({ pythonLine: P('dist = {start'), phase: 'start', activeLine: L('dist[nums] = 0'), cur: nums, nxt: null, length: null, depth: 0, seen: dist.size, queued: queue.length, message: sameAsTarget ? 'The array is already sorted.' : `Start a breadth-first search from ${nums.join(' ')}.` })
  let result = sameAsTarget ? 0 : -1
  if (!sameAsTarget) {
    search: while (queue.length) {
      const cur = queue.shift()
      frames.push({ pythonLine: P('cur = queue.popleft()'), phase: 'pop', activeLine: L('cur = pop front'), cur, nxt: null, length: null, depth: dist.get(key(cur)), seen: dist.size, queued: queue.length, message: `Expand ${cur.join(' ')} at depth ${dist.get(key(cur))}.` })
      for (const length of pre) {
        const nxt = [...cur.slice(0, length).reverse(), ...cur.slice(length)]
        const seenBefore = dist.has(key(nxt))
        if (!seenBefore) {
          dist.set(key(nxt), dist.get(key(cur)) + 1)
          if (key(nxt) === key(target)) {
            frames.push({ pythonLine: P('if nxt == target'), phase: 'found', activeLine: L('if nxt equals target'), cur, nxt, length, depth: dist.get(key(nxt)), seen: dist.size, queued: queue.length, message: `Reversing the first ${length} gives the sorted array in ${dist.get(key(nxt))} moves.` })
            result = dist.get(key(nxt))
            break search
          }
          queue.push(nxt)
          frames.push({ pythonLine: P('queue.append'), phase: 'new', activeLine: L('push nxt onto queue'), cur, nxt, length, depth: dist.get(key(nxt)), seen: dist.size, queued: queue.length, message: `Reverse ${length}: ${nxt.join(' ')} is new at depth ${dist.get(key(nxt))}.` })
        } else {
          frames.push({ pythonLine: P('if nxt not in dist'), phase: 'seen', activeLine: L('if nxt is not in dist'), cur, nxt, length, depth: dist.get(key(nxt)), seen: dist.size, queued: queue.length, message: `Reverse ${length}: ${nxt.join(' ')} was already reached.` })
        }
      }
    }
  }
  frames.push({ pythonLine: P('return -1'), phase: 'done', activeLine: L('return -1'), cur: null, nxt: null, length: null, depth: result, seen: dist.size, queued: 0, message: result >= 0 ? `Sorted in ${result} moves.` : 'The sorted array cannot be reached.' })
  return { input: { nums, pre }, result, frames }
}

export const code = `fewest prefix reversals to sort
  target = 0, 1, ..., n minus 1
  if nums equals target then return 0
  dist[nums] = 0 and queue = [nums]
  while queue is not empty
    cur = pop front of queue
    for each length in pre
      nxt = reverse the first length items of cur
      if nxt is not in dist
        dist[nxt] = dist[cur] + 1
        if nxt equals target then return dist[nxt]
        push nxt onto queue
  return -1`.split('\n').map((text, index) => ({ line: index + 1, text }))

export const python = `from collections import deque

def min_prefix_reversals(nums, pre):
    n = len(nums)
    target = tuple(range(n))
    start = tuple(nums)
    if start == target:
        return 0
    dist = {start: 0}
    queue = deque([start])
    while queue:
        cur = queue.popleft()
        for length in pre:
            nxt = tuple(cur[:length][::-1]) + cur[length:]
            if nxt not in dist:
                dist[nxt] = dist[cur] + 1
                if nxt == target:
                    return dist[nxt]
                queue.append(nxt)
    return -1
`

const pyLines = python.split('\n').map((text, index) => ({ line: index + 1, text }))

const bidirectionalPython = `from collections import deque

def min_prefix_reversals(nums, pre):
    n = len(nums)
    start = tuple(nums)
    target = tuple(range(n))
    if start == target:
        return 0
    # Every reversal is its own inverse, so the move graph is undirected.
    # Grow a BFS from both ends, one whole level at a time, on the smaller frontier.
    dist = [{start: 0}, {target: 0}]
    queues = [deque([start]), deque([target])]
    while queues[0] and queues[1]:
        side = 0 if len(queues[0]) <= len(queues[1]) else 1
        mine, other, q = dist[side], dist[1 - side], queues[side]
        for _ in range(len(q)):
            cur = q.popleft()
            for length in pre:
                nxt = tuple(cur[:length][::-1]) + cur[length:]
                if nxt in mine:
                    continue
                mine[nxt] = mine[cur] + 1
                if nxt in other:
                    return mine[nxt] + other[nxt]
                q.append(nxt)
    return -1
`

const deepeningPython = `def min_prefix_reversals(nums, pre):
    n = len(nums)
    start = tuple(nums)
    target = tuple(range(n))
    if start == target:
        return 0
    # A shortest path visits each arrangement at most once, so it has fewer than n! moves.
    limit = 1
    for i in range(2, n + 1):
        limit *= i

    def within(cur, budget, best_budget):
        if cur == target:
            return True
        if budget == 0:
            return False
        # Skip an arrangement already searched with at least this much budget.
        if best_budget.get(cur, -1) >= budget:
            return False
        best_budget[cur] = budget
        for length in pre:
            nxt = tuple(cur[:length][::-1]) + cur[length:]
            if within(nxt, budget - 1, best_budget):
                return True
        return False

    for depth in range(1, limit):
        if within(start, depth, {}):
            return depth
    return -1
`

export const alternatives = [
  {
    id: 'bidirectional-bfs',
    name: 'Bidirectional breadth-first search',
    intuition: 'Every prefix reversal undoes itself, so a move can be walked backwards. Search level by level from the given arrangement and from the sorted one at the same time, always growing the smaller frontier, and stop at the first arrangement both searches have reached. The two distances add to the answer, and the search often meets far sooner than one search from the start would reach the target.',
    time: 'O(n! x |pre| x n) worst case',
    space: 'O(n!)',
    code: bidirectionalPython,
    python: bidirectionalPython,
  },
  {
    id: 'iterative-deepening',
    name: 'Iterative deepening with a budget table',
    intuition: 'Ask whether the sorted arrangement can be reached within 1 move, then 2, then 3, and so on. Each depth is a depth-first search that gives up when its budget runs out. A table remembers the largest budget each arrangement was searched with, so the same arrangement is not re-expanded with a smaller budget. This trades the queue of breadth-first search for recursion and revisits, and it has no need to store every distance at once.',
    time: 'O(n!^2 x |pre| x n) worst case',
    space: 'O(n!) for the table and the recursion stack',
    code: deepeningPython,
    python: deepeningPython,
  },
]

