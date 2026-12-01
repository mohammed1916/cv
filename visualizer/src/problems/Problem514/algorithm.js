// Dynamic programming over ring positions. After spelling the first k letters, the pointer is
// at some position p; cost[p] is the fewest moves (rotations plus presses) that reach that state.
// Each new key letter is pressed at a matching ring position, reached from any earlier position.
// A nearest-occurrence greedy is not enough, so every reachable source is compared.

export const phases = [
  { id: 'start', label: 'Start', description: 'The pointer is at index 0 at cost 0; every other position is unreachable.' },
  { id: 'letter', label: 'Next key letter', description: 'Find every ring position that shows the next letter of the key.' },
  { id: 'candidate', label: 'Cheapest way in', description: 'For one matching position, compare rotations from every reachable previous position and add one press.' },
  { id: 'commit', label: 'Commit layer', description: 'The new costs for this key letter become the current layer.' },
  { id: 'done', label: 'Complete', description: 'The answer is the cheapest state after the whole key is spelled.' },
]

const LETTERS = /^[a-z]{1,100}$/

// Official constraints: 1 <= ring.length, key.length <= 100, lowercase letters, and every key
// letter appears on the ring (checked against the local statement copy).
// Visual limit: ring at most 40 and key at most 20 so the per-candidate frames stay small.
export function parseInput(text) {
  const tokens = String(text ?? '').trim().split(/\s+/).filter(Boolean)
  if (tokens.length !== 2) throw new Error('Enter the ring letters and the key letters, separated by a space or a new line.')
  const [ring, key] = tokens
  if (!LETTERS.test(ring) || !LETTERS.test(key)) throw new Error('Ring and key must each be 1 to 100 lowercase letters.')
  if (ring.length > 40 || key.length > 20) throw new Error('Visual limit: ring up to 40 letters and key up to 20 letters.')
  for (const letter of key) {
    if (!ring.includes(letter)) throw new Error(`Key letter "${letter}" does not appear on the ring.`)
  }
  return { ring, key }
}

const rotation = (from, to, size) => Math.min(Math.abs(from - to), size - Math.abs(from - to))

export function buildTrace({ ring, key }) {
  const n = ring.length
  const frames = []
  let cost = Array(n).fill(Infinity)
  cost[0] = 0
  // Every frame copies its arrays, so later steps never change an earlier frame.
  const push = fields => frames.push({
    ring,
    key,
    k: -1,
    letter: null,
    candidate: null,
    source: null,
    rotation: null,
    result: null,
    ...fields,
    targets: [...(fields.targets ?? [])],
    next: fields.next ? [...fields.next] : null,
    layer: [...cost],
  })

  push({ phase: 'start', activeLine: 2, why: `The pointer begins at index 0 for free, so only index 0 is reachable at cost 0. Every other position is still unreachable on a ring of length ${n}.`, message: `Pointer at index 0 with cost 0. Ring length ${n}.` })

  for (let k = 0; k < key.length; k++) {
    const letter = key[k]
    const targets = []
    for (let p = 0; p < n; p++) if (ring[p] === letter) targets.push(p)
    const next = Array(n).fill(Infinity)
    push({ phase: 'letter', activeLine: 3, k, letter, targets, why: `Key letter ${k + 1} is "${letter}", so the pointer must land on one of the ${targets.length} ring position(s) showing it.`, message:`Key letter ${k + 1} is "${letter}"; it appears at ${targets.join(', ')}.` })

    for (const p of targets) {
      let best = Infinity
      let bestSource = -1
      for (let q = 0; q < n; q++) {
        if (cost[q] === Infinity) continue
        const total = cost[q] + rotation(q, p, n)
        if (total < best) {
          best = total
          bestSource = q
        }
      }
      next[p] = best + 1
      // Runner-up: the cheapest total from any other reachable source, shown beside the winner.
      let runnerUp = Infinity
      for (let q = 0; q < n; q++) {
        if (cost[q] === Infinity || q === bestSource) continue
        runnerUp = Math.min(runnerUp, cost[q] + rotation(q, p, n))
      }
      const compare = runnerUp === Infinity ? null : {
        left: { label: `Via source ${bestSource}`, value: best },
        right: { label: 'Best other source', value: runnerUp },
        op: '<=',
        verdict: best <= runnerUp ? `Source ${bestSource} is cheapest for position ${p}.` : `Another source is cheaper for position ${p}.`,
      }
      push({
        phase: 'candidate', activeLine: 7, k, letter, targets, candidate: p, source: bestSource,
        rotation: rotation(bestSource, p, n), next, compare,
        why: `Position ${p} shows "${letter}", so the pointer must end there. Every reachable source is tried; the best one is source ${bestSource} at total ${best} before the press.`,
        message: `Position ${p}: cheapest from ${bestSource} (rotate ${rotation(bestSource, p, n)}), plus 1 press = ${next[p]}.`,
      })
    }

    cost = next
    push({ phase: 'commit', activeLine: 8, k, letter, targets, why: `Every matching position for "${letter}" now has its cost. These costs replace the previous layer, which is no longer needed.`, message:`Layer after "${key.slice(0, k + 1)}" recorded.` })
  }

  const result = Math.min(...cost)
  push({ phase: 'done', activeLine: 9, result, why: `The loop stops here because every key letter has been spelled. The cheapest final state costs ${result} steps, so that is the answer.`, message:`Minimum steps: ${result}.` })
  return { input: { ring, key }, result, frames }
}

export const code = [
  'FUNCTION minStepsToSpell(ring, key)',
  '  cost[p] ← unreachable for every p; cost[0] ← 0',
  '  FOR EACH letter IN key',
  '    nextCost[p] ← unreachable for every p',
  '    FOR EACH p WHERE ring[p] = letter',
  '      best ← MIN over reachable q of cost[q] + rotations(q, p)',
  '      nextCost[p] ← best + 1',
  '    cost ← nextCost',
  '  RETURN MIN(cost)',
]

export const python = `def find_rotate_steps(ring, key):
    n = len(ring)
    INF = float('inf')
    cost = [INF] * n
    cost[0] = 0
    for letter in key:
        next_cost = [INF] * n
        for p in range(n):
            if ring[p] != letter:
                continue
            best = min((cost[q] + min(abs(q - p), n - abs(q - p)) for q in range(n) if cost[q] < INF), default=INF)
            next_cost[p] = best + 1
        cost = next_cost
    return min(cost)`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 1, 2: 4, 3: 6, 4: 7, 5: 8, 6: 11, 7: 12, 8: 13, 9: 14 }
