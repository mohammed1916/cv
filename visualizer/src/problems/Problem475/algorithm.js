// Sort both lists, then walk one pointer through the heaters as houses increase. The nearest
// heater index never moves left, so one pass is enough. The answer is the largest nearest distance.

export const phases = [
  { id: 'sorted', label: 'Sort', description: 'Put houses and heaters in order along the line.' },
  { id: 'house', label: 'Next house', description: 'Start from the current nearest heater and look at the next house.' },
  { id: 'advance', label: 'Move pointer', description: 'The next heater is no farther from this house, so it becomes the nearest candidate.' },
  { id: 'measure', label: 'Measure', description: 'Distance from this house to its nearest heater; the radius must cover the largest one.' },
  { id: 'done', label: 'Complete', description: 'Return the smallest common radius.' },
]

// Visual limits only: the solver itself is not capped at these sizes.
export const VISUAL_MAX_ITEMS = 12

export function parseInput(text) {
  let data
  try {
    data = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter a JSON object, for example {"houses":[1,5],"heaters":[2]}.')
  }
  if (!data || typeof data !== 'object') throw new Error('Enter an object with houses and heaters arrays.')
  for (const key of ['houses', 'heaters']) {
    const list = data[key]
    if (!Array.isArray(list) || list.length === 0) throw new Error(`${key} must be a non-empty array.`)
    if (list.length > VISUAL_MAX_ITEMS) throw new Error(`Visual limit: at most ${VISUAL_MAX_ITEMS} ${key} are drawn.`)
    list.forEach(value => {
      if (!Number.isInteger(value) || value < 1) throw new Error(`Every value in ${key} must be a positive integer.`)
    })
  }
  return { houses: data.houses, heaters: data.heaters }
}

export function buildTrace({ houses, heaters }) {
  const frames = []
  const sortedHouses = [...houses].sort((a, b) => a - b)
  const sortedHeaters = [...heaters].sort((a, b) => a - b)
  let radius = 0
  let h = 0
  const push = fields => frames.push({
    houses: [...sortedHouses], heaters: [...sortedHeaters], radius, h, house: null, hi: null, dist: null, activeLine: 2, ...fields,
  })

  push({ phase: 'sorted', message: `Sorted houses: ${sortedHouses.join(', ')}. Sorted heaters: ${sortedHeaters.join(', ')}.` })
  sortedHouses.forEach((house, hi) => {
    push({ phase: 'house', house, hi, activeLine: 4, message: `House ${house}: nearest heater so far is ${sortedHeaters[h]}.` })
    while (h + 1 < sortedHeaters.length && Math.abs(sortedHeaters[h + 1] - house) <= Math.abs(sortedHeaters[h] - house)) {
      h++
      push({ phase: 'advance', house, hi, activeLine: 6, message: `Heater ${sortedHeaters[h]} is no farther from ${house} than ${sortedHeaters[h - 1]}, so move to it.` })
    }
    const dist = Math.abs(sortedHeaters[h] - house)
    radius = Math.max(radius, dist)
    push({ phase: 'measure', house, hi, dist, activeLine: 7, message: `House ${house} to heater ${sortedHeaters[h]}: distance ${dist}. Radius is now ${radius}.` })
  })
  push({ phase: 'done', activeLine: 8, message: `Done: the minimum radius is ${radius}.` })
  return { input: { houses, heaters }, result: radius, frames }
}

export const code = [
  'FUNCTION findRadius(houses, heaters)',
  '  sort houses ascending and heaters ascending',
  '  radius ← 0; h ← 0 (index of the nearest heater so far)',
  '  FOR EACH house IN houses',
  '    WHILE h+1 < length(heaters) AND heater h+1 is no farther from house than heater h',
  '      h ← h + 1',
  '    radius ← max(radius, distance(house, heaters[h]))',
  '  RETURN radius',
]

export const python = `def find_radius(houses, heaters):
    houses = sorted(houses)
    heaters = sorted(heaters)
    radius = 0
    h = 0
    for house in houses:
        while h + 1 < len(heaters) and abs(heaters[h + 1] - house) <= abs(heaters[h] - house):
            h += 1
        radius = max(radius, abs(heaters[h] - house))
    return radius`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 4, 4: 6, 5: 7, 6: 8, 7: 9, 8: 10 }
