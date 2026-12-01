// Frog Jump: search states (stone position, last jump length) with an explicit stack.
// Visual limit only: the scene draws at most the first 60 stones as labelled circles.

export const phases = [
  { id: 'init', label: 'Start', description: 'The frog stands on stone 0 with no previous jump, so the first jump may only be 1.' },
  { id: 'explore', label: 'Pop state', description: 'Take an unexplored state (stone, last jump) from the stack.' },
  { id: 'found', label: 'Last stone', description: 'The popped state sits on the last stone, so the answer is true.' },
  { id: 'try_jump', label: 'Try jump', description: 'Consider the three jump lengths k-1, k and k+1 from the current stone.' },
  { id: 'skip', label: 'Skip jump', description: 'The jump is not positive, lands off a stone, or repeats a seen state.' },
  { id: 'reach', label: 'Reach stone', description: 'The jump lands on a stone in a new state, so record it and push it.' },
  { id: 'not_found', label: 'Unreachable', description: 'Every reachable state was explored without reaching the last stone.' },
]

// Official constraints: 2 <= stones.length <= 2000, stones[0] = 0, strictly increasing,
// and each stone is an integer in 0..2^31-1 (verified against local-reference/leetcode/raw).
export function parseInput(text) {
  let stones
  try { stones = JSON.parse(String(text ?? '')) } catch { throw new Error('Stones must be a JSON array of integers, for example [0,1,3].') }
  if (!Array.isArray(stones)) throw new Error('Stones must be an array.')
  if (stones.length < 2 || stones.length > 2000) throw new Error('The array must contain between 2 and 2000 stones.')
  if (!stones.every(value => Number.isInteger(value) && value >= 0 && value <= 2 ** 31 - 1)) {
    throw new Error('Each stone must be an integer from 0 to 2^31 - 1.')
  }
  if (stones[0] !== 0) throw new Error('The first stone must be at position 0.')
  for (let i = 1; i < stones.length; i++) {
    if (stones[i] <= stones[i - 1]) throw new Error('Stone positions must be strictly increasing.')
  }
  return stones
}

export function buildTrace(stones) {
  const last = stones[stones.length - 1]
  const stoneSet = new Set(stones)
  const seenKeys = new Set()
  const seen = []
  const stack = [{ pos: 0, k: 0 }]
  const frames = []
  const snap = fields => frames.push({
    ...fields,
    seen: seen.map(state => ({ ...state })),
    stack: stack.map(state => ({ ...state })),
  })

  snap({ phase: 'init', pos: 0, k: 0, candidate: null, next: null, activeLine: 5,
    why: `We pop a state (stone, last jump), try the jumps k-1, k and k+1 from it, and repeat until the last stone is popped or the stack is empty. The start is stone 0 with last jump 0, so the only positive candidate for the first jump is 1.`,
    message: 'Start on stone 0 with last jump 0, so the only candidate first jump is 1.' })

  while (stack.length > 0) {
    const { pos, k } = stack.pop()
    snap({ phase: 'explore', pos, k, candidate: null, next: null, activeLine: 7,
      why: `Pop the newest unexplored state. It is stone ${pos} reached with last jump ${k}, so every jump from here must be between ${k - 1} and ${k + 1}.`,
      message: `Pop state: stone ${pos}, last jump ${k}.` })

    if (pos === last) {
      snap({ phase: 'found', pos, k, candidate: null, next: null, activeLine: 8,
        why: `The popped stone ${pos} equals the last stone ${last}. The loop stops here because the frog has reached the end, so the answer is true.`,
        message: `Stone ${pos} is the last stone, so the frog can finish.` })
      return { input: stones, result: true, frames }
    }

    for (const candidate of [k - 1, k, k + 1]) {
      if (candidate <= 0) {
        snap({ phase: 'skip', pos, k, candidate, next: null, activeLine: 10,
          why: `A jump must move the frog forward, so its length must be positive. Candidate ${candidate} is not greater than 0, so this jump is skipped.`,
          compare: { left: { label: 'Jump length', value: candidate }, right: { label: 'Minimum', value: 1 }, op: '<', verdict: 'Not a forward move, so skip it.' },
          message: `Jump ${candidate} is not a forward move: skip it.` })
        continue
      }
      const next = pos + candidate
      if (!stoneSet.has(next)) {
        snap({ phase: 'skip', pos, k, candidate, next, activeLine: 12,
          why: `The jump of ${candidate} from stone ${pos} lands at position ${next}. The frog can only land on a listed stone, and ${next} is not one, so this jump misses.`,
          compare: null,
          message: `No stone at ${next}: the jump of ${candidate} misses.` })
        continue
      }
      const key = `${next}:${candidate}`
      if (seenKeys.has(key)) {
        snap({ phase: 'skip', pos, k, candidate, next, activeLine: 12,
          why: `Stone ${next} is a real stone, but the state (stone ${next}, last jump ${candidate}) is already recorded. Revisiting it cannot give a new result, so it is skipped.`,
          compare: null,
          message: `State (stone ${next}, jump ${candidate}) was already seen.` })
        continue
      }
      seenKeys.add(key)
      seen.push({ pos: next, k: candidate })
      stack.push({ pos: next, k: candidate })
      snap({ phase: 'reach', pos, k, candidate, next, activeLine: 13,
        why: `Jump ${candidate} from stone ${pos} lands on stone ${next}, and the state (${next}, ${candidate}) is new. Record it and push it so it is explored later.`,
        compare: null,
        message: `Jump ${candidate} from ${pos} lands on stone ${next}: record state (${next}, ${candidate}).` })
    }
  }

  snap({ phase: 'not_found', pos: null, k: null, candidate: null, next: null, activeLine: 14,
    why: 'The loop stops here because the stack is empty: every reachable state has been explored and none sits on the last stone. The answer is false.',
    message: 'The stack is empty and the last stone was never reached.' })
  return { input: stones, result: false, frames }
}

export const code = [
  'FUNCTION canCross(stones)',
  '  last ← final stone position',
  '  stoneSet ← set of stone positions',
  '  seen ← empty set of (stone, lastJump)',
  '  stack ← [(0, 0)]',
  '  WHILE stack is not empty',
  '    (pos, k) ← POP stack',
  '    IF pos = last THEN RETURN true',
  '    FOR d IN k-1, k, k+1',
  '      IF d ≤ 0 THEN SKIP d',
  '      next ← pos + d',
  '      IF next is a stone AND (next, d) is new THEN',
  '        mark (next, d) seen, PUSH (next, d)',
  '  RETURN false',
]

export const python = `def can_cross(stones):
    last = stones[-1]
    stone_set = set(stones)
    seen = set()
    stack = [(0, 0)]
    while stack:
        pos, k = stack.pop()
        if pos == last:
            return True
        for d in (k - 1, k, k + 1):
            if d <= 0:
                continue
            nxt = pos + d
            if nxt in stone_set and (nxt, d) not in seen:
                seen.add((nxt, d))
                stack.append((nxt, d))
    return False`

// Pseudocode line -> Python line (1-based).
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8, 9: 10, 10: 11, 11: 13, 12: 14, 13: 15, 14: 17 }
