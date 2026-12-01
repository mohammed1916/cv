// Queue Reconstruction by Height: place people from tallest to shortest. Each person is
// inserted at index k, because k people in front of them are at least as tall, and all of
// those are already placed when shorter people arrive later.

export const phases = [
  { id: 'init', label: 'Sort', description: 'Order people from tallest to shortest; equal heights go by smaller k first.' },
  { id: 'pick', label: 'Pick person', description: 'Take the next person in the sorted order.' },
  { id: 'insert', label: 'Insert at k', description: 'Place the person at index k so exactly k taller-or-equal people stand in front.' },
  { id: 'fail', label: 'No queue', description: 'Fewer than k people are placed, so no queue can satisfy this count.' },
  { id: 'done', label: 'Complete', description: 'Every person is placed; return the queue.' },
]

// Official constraints: 1 <= people.length <= 2000, 0 <= h <= 10^6, 0 <= k < people.length,
// and the queue can be reconstructed (verified against local-reference/leetcode/raw).
export function parseInput(text) {
  let people
  try { people = JSON.parse(String(text ?? '')) } catch { throw new Error('People must be a JSON array of [height, k] pairs.') }
  if (!Array.isArray(people)) throw new Error('People must be an array.')
  if (people.length < 1 || people.length > 2000) throw new Error('The array must contain between 1 and 2000 people.')
  for (const pair of people) {
    if (!Array.isArray(pair) || pair.length !== 2 || !pair.every(Number.isInteger)) throw new Error('Each person must be a [height, k] pair of integers.')
    const [h, k] = pair
    if (h < 0 || h > 10 ** 6) throw new Error('Each height must be from 0 to 10^6.')
    if (k < 0 || k >= people.length) throw new Error('Each k must satisfy 0 <= k < number of people.')
  }
  return people.map(([h, k]) => [h, k])
}

const byHeightThenK = (a, b) => (b[0] - a[0]) || (a[1] - b[1])

export function buildTrace(people) {
  const order = [...people].sort(byHeightThenK)
  const queue = []
  const frames = []
  const snap = fields => frames.push({
    ...fields,
    order: order.map(pair => [...pair]),
    queue: queue.map(pair => [...pair]),
  })

  snap({ phase: 'init', index: -1, person: null, insertAt: null, activeLine: 2,
    why: 'We do this step and repeat it until every person is placed. Each person goes to index k, because exactly k taller-or-equal people must stand in front, and taller people are already placed. The queue starts empty, and people are sorted tallest first.',
    message: `Sorted ${order.length} people: tallest first, then smaller k first.` })

  for (let index = 0; index < order.length; index++) {
    const [h, k] = order[index]
    snap({ phase: 'pick', index, person: [h, k], insertAt: k, activeLine: 4,
      why: `Person ${index + 1} of ${order.length} is height ${h} with k = ${k}. Everyone already placed is at least as tall, so the k count can be checked against the queue length right now.`,
      message: `Next person: height ${h}, k = ${k}.` })
    if (k > queue.length) {
      snap({ phase: 'fail', index, person: [h, k], insertAt: k, activeLine: 5,
        why: `The loop stops here because k = ${k} is larger than the ${queue.length} people already placed, so there are not enough taller people to stand in front. No valid queue exists.`,
        compare: { left: { label: 'k', value: k }, right: { label: 'Placed so far', value: queue.length }, op: '>', verdict: 'Too few people in front, so the queue fails.' },
        message: `Only ${queue.length} people placed, but k = ${k}: no queue fits this count.` })
      throw new Error(`No queue satisfies the counts: person (${h}, ${k}) needs ${k} taller-or-equal people in front.`)
    }
    queue.splice(k, 0, [h, k])
    snap({ phase: 'insert', index, person: [h, k], insertAt: k, activeLine: 6,
      why: `k = ${k} is not larger than the ${queue.length - 1} people already placed, so the check passes. Inserting at index ${k} leaves exactly ${k} people in front.`,
      compare: { left: { label: 'k', value: k }, right: { label: 'Placed so far', value: queue.length - 1 }, op: '<=', verdict: 'Enough people placed, so insert at index k.' },
      message: `Insert (${h}, ${k}) at index ${k}.` })
  }

  const result = queue.map(pair => [...pair])
  snap({ phase: 'done', index: order.length, person: null, insertAt: null, activeLine: 7,
    why: `The loop stops here because every person has been placed. Each person has exactly k taller-or-equal people in front, giving a queue of ${result.length} people.`,
    message: `Done: ${result.length} people in queue order.` })
  return { input: people, result, frames }
}

export const code = [
  'FUNCTION reconstructQueue(people)',
  '  order ← people sorted by height DESC, then k ASC',
  '  queue ← empty list',
  '  FOR EACH (h, k) IN order',
  '    IF k > length(queue) THEN STOP: no queue fits',
  '    INSERT (h, k) AT index k OF queue',
  '  RETURN queue',
]

export const python = `def reconstruct_queue(people):
    order = sorted(people, key=lambda p: (-p[0], p[1]))
    queue = []
    for h, k in order:
        if k > len(queue):
            raise ValueError("no valid queue")
        queue.insert(k, [h, k])
    return queue`

// Pseudocode line -> Python line (1-based).
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 7, 7: 8 }
