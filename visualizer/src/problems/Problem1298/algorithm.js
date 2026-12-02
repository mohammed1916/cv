const FIELDS = ['status', 'candies', 'keys', 'containedBoxes', 'initialBoxes']

export function parseInput(text) {
  let obj
  try { obj = typeof text === 'string' ? JSON.parse(text) : text } catch { throw new Error('Use a JSON object with status, candies, keys, containedBoxes and initialBoxes.') }
  if (!obj || typeof obj !== 'object' || FIELDS.some(field => !(field in obj))) throw new Error('Use an object with status, candies, keys, containedBoxes and initialBoxes.')
  const { status, candies, keys, containedBoxes, initialBoxes } = obj
  if (!Array.isArray(status) || status.length < 1 || status.length > 24) throw new Error('This visualization accepts 1 to 24 boxes.')
  const n = status.length
  const isBox = value => Number.isInteger(value) && value >= 0 && value < n
  if (status.some(value => value !== 0 && value !== 1)) throw new Error('status entries must be 0 (locked) or 1 (open).')
  if (!Array.isArray(candies) || candies.length !== n || candies.some(value => !Number.isInteger(value) || value < 1 || value > 1000)) {
    throw new Error('candies must have one integer from 1 to 1000 per box.')
  }
  for (const [name, lists] of [['keys', keys], ['containedBoxes', containedBoxes]]) {
    if (!Array.isArray(lists) || lists.length !== n) throw new Error(`${name} must have one list per box.`)
    lists.forEach(list => {
      if (!Array.isArray(list) || list.length > n || list.some(value => !isBox(value)) || new Set(list).size !== list.length) {
        throw new Error(`Each ${name} entry must be a list of distinct box indices from 0 to ${n - 1}.`)
      }
    })
  }
  if (!Array.isArray(initialBoxes) || initialBoxes.some(value => !isBox(value))) throw new Error(`initialBoxes must list box indices from 0 to ${n - 1}.`)
  return { status, candies, keys, containedBoxes, initialBoxes }
}

export const code = `function maxCandies(status, candies, keys, containedBoxes, initialBoxes) {
  const n = status.length
  const hasKey = Array(n).fill(false)
  const opened = Array(n).fill(false)
  const waiting = new Set()
  const queue = [...initialBoxes]
  let total = 0
  while (queue.length > 0) {
    const box = queue.pop()
    if (opened[box]) continue
    if (status[box] === 0 && !hasKey[box]) { waiting.add(box); continue }
    opened[box] = true
    total += candies[box]
    for (const key of keys[box]) {
      hasKey[key] = true
      if (waiting.has(key)) { waiting.delete(key); queue.push(key) }
    }
    for (const contained of containedBoxes[box]) queue.push(contained)
  }
  return total
}`.split('\n').map((text, index) => ({ line: index + 1, text }))

export const python = `def max_candies(status, candies, keys, contained_boxes, initial_boxes):
    n = len(status)
    has_key = [False] * n
    opened = [False] * n
    waiting = set()
    queue = list(initial_boxes)
    total = 0
    while queue:
        box = queue.pop()
        if opened[box]:
            continue
        if status[box] == 0 and not has_key[box]:
            waiting.add(box)
            continue
        opened[box] = True
        total += candies[box]
        for key in keys[box]:
            has_key[key] = True
            if key in waiting:
                waiting.remove(key)
                queue.append(key)
        for contained in contained_boxes[box]:
            queue.append(contained)
    return total`

export const pythonLineMap = { 6: 6, 8: 8, 9: 9, 10: 10, 11: 12, 12: 15, 13: 16, 14: 17, 18: 22, 20: 24 }

export function buildTrace(input) {
  const { status, candies, keys, containedBoxes, initialBoxes } = parseInput(input)
  const n = status.length
  const hasKey = Array(n).fill(false)
  const opened = Array(n).fill(false)
  const waiting = []
  const queue = [...initialBoxes]
  let total = 0
  let current = null
  const frames = []
  const snap = (phase, activeLine, message, extra = {}) => frames.push({
    phase, activeLine, message, status, candies, current,
    hasKey: [...hasKey], opened: [...opened], waiting: [...waiting], queue: [...queue], total, ...extra,
  })

  snap('start', 6, `Queue the ${initialBoxes.length} initial boxes. Nothing is open yet.`, {
    why: 'Only boxes handed to us at the start can be reached first, so they form the starting queue.',
    compare: null,
  })
  while (queue.length) {
    snap('loop', 8, `Queue has ${queue.length} box(es); take the last one.`, {
      why: 'The queue holds boxes we can reach but have not processed yet, so the loop continues while it is not empty.',
      compare: { left: { label: 'Queue length', value: queue.length }, right: { label: 'Empty', value: 0 }, op: '>',
        verdict: 'Boxes are still waiting in the queue, so take the last one.' },
    })
    const box = queue.pop()
    current = box
    if (opened[box]) {
      snap('skip', 10, `Box ${box} is already open, so skip it.`, {
        why: 'A box can be queued more than once, for example from two different boxes, but its candies are collected only once.',
        compare: { left: { label: 'Open flag', value: 1 }, right: { label: 'Unopened flag', value: 0 }, op: '≠',
          verdict: 'It is already open, so it is skipped.' },
      })
      continue
    }
    if (status[box] === 0 && !hasKey[box]) {
      if (!waiting.includes(box)) waiting.push(box)
      snap('wait', 11, `Box ${box} is locked and no key is held, so it waits.`, {
        why: 'A locked box can only be opened with a key, and no key for it has been found yet, so it is parked until one appears.',
        compare: { left: { label: 'Status', value: status[box] }, right: { label: 'Open status', value: 1 }, op: '<',
          verdict: 'It is locked and no key is held, so it waits.' },
      })
      continue
    }
    opened[box] = true
    total += candies[box]
    snap('open', 12, `Open box ${box} and collect ${candies[box]} candies.`, {
      why: 'The box is open either because its status is already open or because a key for it has been found, so its candies count.',
      compare: { left: { label: 'Status', value: status[box] }, right: { label: 'Open status', value: 1 }, op: '=',
        verdict: status[box] === 1 ? 'It starts open, so its candies are collected.' : 'It starts locked, but a key is held, so it opens.' },
    })
    for (const key of keys[box]) {
      hasKey[key] = true
      const at = waiting.indexOf(key)
      if (at !== -1) {
        waiting.splice(at, 1)
        queue.push(key)
      }
    }
    snap('key', 14, keys[box].length ? `Box ${box} holds keys ${keys[box].join(', ')}.` : `Box ${box} holds no keys.`, {
      why: 'Keys found inside an opened box are kept, and any locked box that was waiting for one of them moves back into the queue.',
      compare: { left: { label: 'Keys found', value: keys[box].length }, right: { label: 'Empty', value: 0 }, op: '>',
        verdict: keys[box].length ? 'Keys were found, so any waiting boxes they open are queued again.' : 'No keys were found, so nothing new opens.' },
    })
    for (const contained of containedBoxes[box]) queue.push(contained)
    snap('contain', 18, containedBoxes[box].length ? `Box ${box} contains boxes ${containedBoxes[box].join(', ')}.` : `Box ${box} contains no boxes.`, {
      why: 'Boxes found inside an opened box become reachable, so they join the queue to be checked.',
      compare: { left: { label: 'Boxes inside', value: containedBoxes[box].length }, right: { label: 'Empty', value: 0 }, op: '>',
        verdict: containedBoxes[box].length ? 'Boxes were found inside, so they are queued.' : 'No boxes were found inside, so the queue is unchanged.' },
    })
  }
  current = null
  snap('done', 20, `No reachable box is left. Return ${total} candies.`, {
    result: total,
    why: 'Every reachable box has either been opened or is still waiting for a key that never came, so the collected total is the answer.',
    compare: null,
  })
  return { input: { status, candies, keys, containedBoxes, initialBoxes }, result: total, frames }
}
