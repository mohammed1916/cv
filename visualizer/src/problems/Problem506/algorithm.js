// Sort the indices by score (highest first). The position in that order is the rank, and the
// top three ranks use medal labels; every other rank is written as its number.

// Visual limit only: every frame stores a full snapshot. The official limit is 10^4 entries.
export const VISUAL_LIMIT = 24

export const phases = [
  { id: 'sort', label: 'Sort by score', description: 'Order the athletes by score, highest first, remembering each original position.' },
  { id: 'rank', label: 'Next rank', description: 'Take the athlete at the next rank in the sorted order.' },
  { id: 'medal', label: 'Medal label', description: 'Ranks 1 to 3 receive Gold, Silver or Bronze Medal.' },
  { id: 'plain', label: 'Numeric label', description: 'Ranks from 4 onward receive their rank number as text.' },
  { id: 'assign', label: 'Write answer', description: 'Write the label into the athlete original position.' },
  { id: 'done', label: 'Complete', description: 'Every original position has its label.' },
]

// Official constraints: unique non-negative integer scores, 1 <= n <= 10^4, 0 <= score <= 10^6.
export function parseInput(text) {
  const body = String(text ?? '').trim().replace(/^\[/, '').replace(/\]$/, '')
  const parts = body.split(/[\s,]+/).filter(Boolean)
  if (parts.length === 0) throw new Error('Enter at least one score, e.g. [42,17,89].')
  if (!parts.every(part => /^\d+$/.test(part))) throw new Error('Every score must be a non-negative integer.')
  const scores = parts.map(Number)
  if (scores.length > 10000) throw new Error('Official constraint: at most 10^4 scores.')
  if (scores.some(value => value > 1e6)) throw new Error('Official constraint: 0 <= score <= 10^6.')
  if (new Set(scores).size !== scores.length) throw new Error('Scores must be unique.')
  if (scores.length > VISUAL_LIMIT) {
    throw new Error(`Visual limit: the walkthrough accepts up to ${VISUAL_LIMIT} scores because each step stores a full snapshot.`)
  }
  return scores
}

export const MEDALS = ['Gold Medal', 'Silver Medal', 'Bronze Medal']

export function buildTrace(scores) {
  const n = scores.length
  const frames = []
  const answer = new Array(n).fill('')
  const snap = fields => frames.push({
    scores: [...scores], order: [], rank: 0, idx: null, label: null, placed: 0,
    answer: [...answer], ...fields,
  })

  const order = scores.map((_, index) => index).sort((a, b) => scores[b] - scores[a])
  snap({ phase: 'sort', activeLine: 3, order: [...order],
    why: `We sort the ${n} athletes by score, highest first, so position in the sorted list is the rank. The original positions are kept so each label can be written back to the right athlete.`,
    message: `Sorted by score, highest first: positions [${order.join(', ')}].` })

  for (let rank = 1; rank <= n; rank += 1) {
    const idx = order[rank - 1]
    snap({ phase: 'rank', activeLine: 6, order: [...order], rank, idx, placed: rank - 1,
      why: `Rank ${rank} is the athlete with score ${scores[idx]}, the ${rank === 1 ? 'highest' : 'next highest'} left in the order. Their rank decides the label.`,
      message: `Rank ${rank}: athlete at original position ${idx} with score ${scores[idx]}.` })
    let label
    if (rank <= 3) {
      label = MEDALS[rank - 1]
      snap({ phase: 'medal', activeLine: 7, order: [...order], rank, idx, label, placed: rank - 1,
        why: `Rank ${rank} is within the top three, so it gets the medal "${label}". The medal names are fixed by the problem, not by the score.`,
        message: `Rank ${rank} is a medal place: "${label}".` })
    } else {
      label = String(rank)
      snap({ phase: 'plain', activeLine: 8, order: [...order], rank, idx, label, placed: rank - 1,
        why: `Rank ${rank} is past the medal places, so its label is its number "${label}". The check rank <= 3 failed here.`,
        message: `Rank ${rank} is past the medals: label "${label}".` })
    }
    answer[idx] = label
    snap({ phase: 'assign', activeLine: 9, order: [...order], rank, idx, label, placed: rank,
      why: `We write "${label}" into the answer at original position ${idx}, so the athlete who scored ${scores[idx]} gets this rank.`,
      message: `answer[${idx}] = "${label}".` })
  }

  snap({ phase: 'done', activeLine: 10, order: [...order], rank: n, idx: null, label: null, placed: n,
    why: `The loop stops here because every rank from 1 to ${n} has been written. Each original position now has its label.`,
    message: `Done. Answer: [${answer.map(text => `"${text}"`).join(', ')}].` })
  return { input: [...scores], result: [...answer], frames }
}

export const code = [
  'FUNCTION findRelativeRanks(score)',
  '  n ← length of score',
  '  order ← indices 0..n−1 sorted by score, highest first',
  '  answer ← n empty strings',
  '  FOR rank ← 1 TO n',
  '    idx ← order[rank − 1]',
  '    IF rank ≤ 3 THEN label ← medal name for rank',
  '    ELSE label ← text of rank',
  '    answer[idx] ← label',
  '  RETURN answer',
]

export const python = `def find_relative_ranks(score):
    n = len(score)
    order = sorted(range(n), key=lambda i: score[i], reverse=True)
    answer = [""] * n
    medals = ["Gold Medal", "Silver Medal", "Bronze Medal"]
    for rank in range(1, n + 1):
        idx = order[rank - 1]
        if rank <= 3:
            label = medals[rank - 1]
        else:
            label = str(rank)
        answer[idx] = label
    return answer`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 6, 6: 7, 7: 8, 8: 10, 9: 12, 10: 13 }
