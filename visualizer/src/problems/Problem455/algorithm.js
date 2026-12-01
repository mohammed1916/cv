// Sort the children and the cookies. Give the least demanding child the smallest cookie that satisfies
// them; a cookie too small for the current child cannot satisfy anyone later, so it is passed over.
export const phases = [
  { id: 'start', label: 'Start', description: 'Read the greed factors and the cookie sizes as given.' },
  { id: 'sorted', label: 'Sort both lists', description: 'Sort children by greed and cookies by size, both ascending.' },
  { id: 'init_pointers', label: 'Set pointers', description: 'i points at the least demanding child and j at the smallest cookie.' },
  { id: 'checking', label: 'Compare', description: 'While both pointers are in range, test the cookie at j against the child at i.' },
  { id: 'matched', label: 'Satisfied', description: 'The cookie is big enough, so the child is satisfied; move to the next child.' },
  { id: 'skip_cookie', label: 'Skip cookie', description: 'The cookie is too small even for this child, so it can never satisfy a later child either; move to the next cookie.' },
  { id: 'done', label: 'Complete', description: 'Return the number of satisfied children.' },
]

// Visual limit, not an official constraint: at most 12 children and 12 cookies.
export const VISUAL_MAX_ITEMS = 12

// Official constraints (checked against local reference): 1 <= greed.length <= 3 * 10^4,
// 0 <= cookies.length <= 3 * 10^4, and every greed factor and cookie size is between 1 and 2^31 - 1.
function parseList(line, name, required) {
  if (line === '') {
    if (required) throw new Error(`Enter at least one ${name} on the first line.`)
    return []
  }
  const parts = line.split(',').map(part => part.trim())
  if (parts.some(part => !/^\d+$/.test(part))) throw new Error(`The ${name} must be comma-separated whole numbers.`)
  const values = parts.map(Number)
  if (values.some(value => value < 1 || value > 2 ** 31 - 1)) throw new Error(`Each ${name.replace(/s$/, '')} must be between 1 and 2^31 - 1.`)
  if (values.length > VISUAL_MAX_ITEMS) throw new Error(`The visual accepts at most ${VISUAL_MAX_ITEMS} ${name}.`)
  return values
}

export function parseInput(text) {
  const lines = String(text ?? '').split(/\r?\n/)
  if (lines.slice(2).some(line => line.trim() !== '')) throw new Error('Use two lines: greed factors, then cookie sizes.')
  const greed = parseList((lines[0] ?? '').trim(), 'greed factors', true)
  const cookies = parseList((lines[1] ?? '').trim(), 'cookie sizes', false)
  return { greed, cookies }
}

export function buildTrace({ greed, cookies }) {
  const frames = []
  const g = [...greed]
  const s = [...cookies]
  const pairs = []
  let i = 0
  let j = 0

  // Each frame is a full snapshot: copies of both lists, the pointers and the pairs made so far.
  const push = fields => frames.push({
    greed: [...g],
    cookies: [...s],
    i,
    j,
    matched: pairs.length,
    pairs: pairs.map(pair => [...pair]),
    ...fields,
  })

  push({ phase: 'start', activeLine: 2, why: `We pair the least demanding child with the smallest cookie that satisfies them, and repeat until either the children or the cookies run out. There are ${greed.length} children and ${cookies.length} cookies, not yet ordered.`, message: `${greed.length} children and ${cookies.length} cookies.` })

  g.sort((a, b) => a - b)
  s.sort((a, b) => a - b)
  push({ phase: 'sorted', activeLine: 3, why: `Sorting lets one scan meet the children in order of greed and the cookies in order of size, so each cookie is looked at once.`, message: `Greed ${JSON.stringify(g)}; sizes ${JSON.stringify(s)}.` })

  push({ phase: 'init_pointers', activeLine: 4, why: `Both pointers start at the smallest values: child 0 is the least demanding and cookie 0 is the smallest. The loop stops as soon as either pointer passes the end of its list.`, message: 'i = 0 (least demanding child), j = 0 (smallest cookie).' })

  while (i < g.length && j < s.length) {
    push({ phase: 'checking', activeLine: 5, why: `Child ${i} needs ${g[i]}, and cookie ${j} has size ${s[j]}. The cookie works only if it is at least the greed factor.`,
      compare: { left: { label: 'Cookie size', value: s[j] }, right: { label: 'Greed', value: g[i] }, op: s[j] >= g[i] ? '>=' : '<', verdict: s[j] >= g[i] ? 'The cookie is big enough, so the child is satisfied.' : 'The cookie is too small for this child, so it is skipped.' },
      message: `Child ${i} needs ${g[i]}; cookie ${j} has size ${s[j]}.` })
    if (s[j] >= g[i]) {
      pairs.push([i, j])
      i++
      push({ phase: 'matched', activeLine: 7, why: `Cookie ${s[j]} meets the need of ${g[i - 1]}, so that child takes it. The child pointer moves on to the next, more demanding child, and the cookie pointer moves on too because each cookie serves one child.`, message: `Cookie ${s[j]} satisfies the child needing ${g[i - 1]}. Satisfied: ${i}.` })
    } else {
      push({ phase: 'skip_cookie', activeLine: 8, why: `Cookie ${s[j]} is smaller than ${g[i]}. Children are sorted, so every later child needs at least ${g[i]}; this cookie can never satisfy anyone and is skipped.`, message: `Cookie ${s[j]} is too small for ${g[i]}; skip it.` })
    }
    j++
  }

  push({ phase: 'done', activeLine: 9, why: `The loop stops here because either every child has been checked or the cookies have run out. ${i} child(ren) were satisfied, which is the most that can be matched.`, message: `Done: ${i} children satisfied.` })
  return { input: { greed, cookies }, result: i, frames }
}

export const code = [
  'FUNCTION findContentChildren(greed, sizes)',
  '  sort greed ascending',
  '  sort sizes ascending',
  '  i ← 0, j ← 0',
  '  WHILE i < length(greed) AND j < length(sizes)',
  '    IF sizes[j] ≥ greed[i] THEN',
  '      i ← i + 1',
  '    j ← j + 1',
  '  RETURN i',
]

export const python = `def find_content_children(greed, sizes):
    greed = sorted(greed)
    sizes = sorted(sizes)
    i = j = 0
    while i < len(greed) and j < len(sizes):
        if sizes[j] >= greed[i]:
            i += 1
        j += 1
    return i`

// Pseudocode line -> Python line. The listings have the same nine steps.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8, 9: 9 }
