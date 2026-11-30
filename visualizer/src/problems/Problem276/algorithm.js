// Two running counts per post: posts that match the previous colour ("same") and posts that differ ("different").
export const phases = [
  { id: 'init', label: 'Start', description: 'Post 1 can take any of the k colours, so different = k and same = 0.' },
  { id: 'extend', label: 'Extend fence', description: 'Add one post. Matching the previous post reuses the old different count; a new colour gives previous total times (k - 1).' },
  { id: 'done', label: 'Complete', description: 'Return same + different for the last post.' },
]

// Input is "n,k" (posts, colours). Visual limits: n <= 50 and k <= 100000.
// The official bounds were not checked against a local raw statement, so they are unverified.
export function parseInput(text) {
  const body = String(text ?? '').trim().replace(/^\[/, '').replace(/\]$/, '')
  const parts = body.split(',').map(part => part.trim())
  if (parts.length !== 2) throw new Error('Enter two numbers: posts n and colours k, such as "8,3".')
  const [n, k] = parts.map(part => {
    if (!/^\d+$/.test(part)) throw new Error(`"${part}" is not a whole number.`)
    return Number(part)
  })
  if (n > 50) throw new Error('Visual limit: n is at most 50 so the fence stays readable.')
  if (k < 1) throw new Error('Use at least one colour (k >= 1).')
  if (k > 100000) throw new Error('Visual limit: k is at most 100000.')
  return { n, k }
}

export function buildTrace({ n, k }) {
  const frames = []
  const push = fields => frames.push({ n, k, ...fields })
  if (n === 0) {
    push({ phase: 'done', activeLine: 2, post: 0, same: 0, different: 0, output: 0, previous: null,
      why: 'The loop stops here before it starts because there are no posts. The check n = 0 is true, so the answer is 0 by this visual convention.',
      compare: { left: { label: 'Posts', value: 0 }, right: { label: 'Zero check', value: 0 }, op: '=', verdict: 'Equal, so the function returns 0 at once.' },
      message: 'Zero posts: the answer is 0 by this visual convention.' })
    return { input: { n, k }, result: 0, frames }
  }
  let same = 0
  let different = k
  push({ phase: 'init', activeLine: 3, post: 1, same, different, output: null, previous: null,
    why: `We do this step and repeat it until every post from 2 to ${n} is counted. Post 1 has no neighbour yet, so all ${k} colours are open: different = ${k} and same = 0.`,
    compare: null,
    message: `Post 1 can take any of ${k} colours: same = 0, different = ${k}.` })
  for (let post = 2; post <= n; post++) {
    const previous = same + different
    same = different
    different = previous * (k - 1)
    push({ phase: 'extend', activeLine: 7, post, same, different, output: null, previous,
      why: `Post ${post} can match post ${post - 1} (the old different count, ${same}) or take a new colour. A new colour has ${k - 1} choices, so different = ${previous} × ${k - 1} = ${different}.`,
      compare: { left: { label: 'Ways that change colour', value: different }, right: { label: 'Ways that match', value: same }, op: '>', verdict: different > same ? 'Most arrangements now change colour.' : 'Matching and changing are equal here.' },
      message: `Post ${post}: same = previous different, so same = ${same}; different = ${previous} × ${k - 1} = ${different}.` })
  }
  const output = same + different
  push({ phase: 'done', activeLine: 8, post: n, same, different, output, previous: null,
    why: `The loop stops here because every post from 2 to ${n} has been counted. Adding the two running totals gives ${output} valid paintings.`,
    compare: null,
    message: `Total valid paintings = same + different = ${same} + ${different} = ${output}.` })
  return { input: { n, k }, result: output, frames }
}

export const code = [
  'FUNCTION numWays(n, k)',
  '  IF n = 0 THEN RETURN 0',
  '  same ← 0, different ← k',
  '  FOR post ← 2 TO n DO',
  '    previous ← same + different',
  '    same ← different',
  '    different ← previous × (k − 1)',
  '  RETURN same + different',
]

export const python = `def num_ways(n, k):
    if n == 0:
        return 0
    same, different = 0, k
    for _ in range(2, n + 1):
        previous = same + different
        same = different
        different = previous * (k - 1)
    return same + different`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 4, 4: 5, 5: 6, 6: 7, 7: 8, 8: 9 }
