// Dense rank: equal scores share one rank and the next distinct score takes the next integer.
// Models: SELECT score, DENSE_RANK() OVER (ORDER BY score DESC) AS rank FROM Scores ORDER BY score DESC.
// Official numeric bounds are NOT verified here (see local draft); only structural rules are enforced.

export const phases = [
  { id: 'init', label: 'Start', description: 'Read the score rows. No rank is assigned yet.' },
  { id: 'distinct', label: 'Collect distinct', description: 'Keep each score value once, in the order it first appears.' },
  { id: 'sort', label: 'Sort descending', description: 'Order the distinct values from highest to lowest.' },
  { id: 'rank', label: 'Assign rank', description: 'Walk the distinct values from the top; each one takes the next rank.' },
  { id: 'emit', label: 'Emit rows', description: 'Attach each row its rank by score, ordered by score descending.' },
  { id: 'done', label: 'Complete', description: 'Every row has a dense rank.' },
]

// Input is a JSON array of { id, score } rows. id is the primary key, so it must be unique.
export function parseInput(text) {
  let rows
  try {
    rows = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Enter a JSON array of { id, score } rows.')
  }
  if (!Array.isArray(rows)) throw new Error('Enter a JSON array of { id, score } rows.')
  const ids = new Set()
  for (const row of rows) {
    if (!row || !Number.isInteger(row.id)) throw new Error('Every row needs an integer id.')
    if (ids.has(row.id)) throw new Error(`id ${row.id} appears twice, but id is the primary key.`)
    ids.add(row.id)
    if (typeof row.score !== 'number' || !Number.isFinite(row.score)) throw new Error(`Row ${row.id} needs a numeric score.`)
  }
  return rows.map(row => ({ id: row.id, score: row.score }))
}

export function buildTrace(rows) {
  const frames = []
  const rankOf = new Map()
  const distinct = []
  let rank = null
  let current = null

  const snapshotRows = () => rows.map(row => ({ id: row.id, score: row.score, rank: rankOf.has(row.score) ? rankOf.get(row.score) : null }))
  const push = fields => frames.push({
    rows: snapshotRows(),
    distinct: [...distinct],
    rank,
    current,
    output: [],
    ...fields,
  })

  push({ phase: 'init', activeLine: 1, why: `We do this step and repeat it until every one of the ${rows.length} rows has been read and given its dense rank. No rank is assigned yet.`, compare: null, message: `Start with ${rows.length} rows. No rank is assigned yet.` })

  for (const row of rows) {
    current = row.score
    const matches = distinct.filter(value => value === row.score).length
    if (!distinct.includes(row.score)) distinct.push(row.score)
    push({
      phase: 'distinct',
      activeLine: 3,
      why: matches
        ? `Score ${row.score} from id ${row.id} is already in the distinct list, so it is skipped. Each score is kept once.`
        : `Score ${row.score} from id ${row.id} is not in the distinct list yet, so it is appended. The list now has ${distinct.length} distinct value${distinct.length === 1 ? '' : 's'}.`,
      compare: {
        left: { label: 'Matches for this score', value: matches },
        right: { label: 'Matches needed to add it', value: 0 },
        op: matches ? '≠' : '=',
        verdict: matches ? 'Already listed, so skip it.' : 'Not listed yet, so append it.',
      },
      message: `Score ${row.score} (id ${row.id}). Distinct values so far: ${distinct.length}.`,
    })
  }
  current = null

  distinct.sort((a, b) => b - a)
  push({ phase: 'sort', activeLine: 4, why: distinct.length ? `The distinct list is sorted from highest to lowest, so the top score, ${distinct[0]}, will get rank 1.` : 'There are no scores, so the sorted list is empty and no rank is given.', compare: null, message: `Sorted distinct scores, highest first: ${distinct.join(', ')}.` })

  rank = 0
  for (const value of distinct) {
    rank += 1
    rankOf.set(value, rank)
    current = value
    push({ phase: 'rank', activeLine: 7, why: `Walking down the sorted list, score ${value} is the ${rank === 1 ? 'highest' : 'next lower'} distinct value, so it takes rank ${rank}. Every row with ${value} shares this rank.`, compare: null, message: `Score ${value} takes dense rank ${rank}.` })
  }
  current = null
  rank = null

  const ordered = [...rows].sort((a, b) => (b.score - a.score) || (a.id - b.id))
  const output = []
  for (const row of ordered) {
    output.push({ score: row.score, rank: rankOf.get(row.score) })
    frames.push({
      rows: snapshotRows(),
      distinct: [...distinct],
      rank,
      current: row.score,
      output: output.map(entry => ({ ...entry })),
      phase: 'emit',
      activeLine: 8,
      why: `Id ${row.id} has score ${row.score}, which was given rank ${rankOf.get(row.score)}. Rows are emitted from the highest score down, so this row joins the result next.`,
      compare: null,
      message: `Emit score ${row.score} with rank ${rankOf.get(row.score)}.`,
    })
  }

  push({ phase: 'done', activeLine: 9, why: `The loop stops here because all ${output.length} rows have been emitted with their ranks. Scores that tie keep one rank, and the ranks have no gaps.`, compare: null, output: output.map(entry => ({ ...entry })), message: `Done. ${output.length} rows, ${distinct.length} distinct ranks.` })
  return { input: rows, result: output, frames }
}

export const code = [
  'FUNCTION rankScores(rows)',
  '  distinct ← empty list',
  '  FOR EACH row IN rows: IF row.score NOT IN distinct THEN APPEND row.score TO distinct',
  '  sort distinct DESCENDING',
  '  rank ← 0; rankOf ← empty map',
  '  FOR EACH value IN distinct (highest first)',
  '    rank ← rank + 1; rankOf[value] ← rank',
  '  result ← rows ordered by score DESCENDING, each with rankOf[score]',
  '  RETURN result',
]

export const python = `def rank_scores(rows):
    distinct = []
    for row in rows:
        if row['score'] not in distinct:
            distinct.append(row['score'])
    distinct.sort(reverse=True)
    rank = 0
    rank_of = {}
    for value in distinct:
        rank += 1
        rank_of[value] = rank
    ordered = sorted(rows, key=lambda row: (-row['score'], row['id']))
    return [{'score': row['score'], 'rank': rank_of[row['score']]} for row in ordered]`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 6, 5: 7, 6: 9, 7: 10, 8: 12, 9: 13 }
