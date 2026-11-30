// Two passes: the first pass finds bulls (exact digit and position matches) and tallies the unmatched
// secret digits; the second pass counts cows by spending those tallies on unmatched guess digits.

export const phases = [
  { id: 'init', label: 'Start', description: 'Set bulls and cows to 0 and make ten empty digit tallies.' },
  { id: 'bull_check', label: 'Compare', description: 'Compare the secret and guess digits at this position.' },
  { id: 'bull_found', label: 'Bull', description: 'Same digit in the same place: a bull. Nothing is tallied for it.' },
  { id: 'tally', label: 'Tally secret', description: 'Not a bull: add this secret digit to its tally for the second pass.' },
  { id: 'cow_check', label: 'Check cow', description: 'Second pass: skip bulls, then check whether the guess digit still has a spare in the tally.' },
  { id: 'cow_found', label: 'Cow', description: 'The digit is in the secret somewhere else and still unmatched: a cow. Spend one from the tally.' },
  { id: 'done', label: 'Complete', description: 'Return the hint as xAyB.' },
]

// Input text: "secret,guess" with equal lengths. Recalled official bounds (not verified locally):
// 1 <= length <= 1000 and digits only.
export function parseInput(text) {
  const parts = String(text ?? '').split(',').map(part => part.trim())
  if (parts.length !== 2) throw new Error('Enter the secret and guess separated by a comma, for example 1807,7810.')
  const [secret, guess] = parts
  if (!/^\d+$/.test(secret) || !/^\d+$/.test(guess)) throw new Error('secret and guess must contain digits only and must not be empty.')
  if (secret.length !== guess.length) throw new Error('secret and guess must be the same length.')
  if (secret.length > 1000) throw new Error('The problem allows at most 1000 digits.')
  return { secret, guess }
}

export function buildTrace({ secret, guess }) {
  const n = secret.length
  const frames = []
  const counts = Array(10).fill(0)
  const marks = Array(n).fill(null)
  let bulls = 0
  let cows = 0
  const snap = fields => ({
    secret,
    guess,
    marks: [...marks],
    counts: [...counts],
    bulls,
    cows,
    pointer: null,
    result: null,
    ...fields,
  })

  frames.push(snap({ phase: 'init', activeLine: 2, why: `We do this step and repeat it until every position has been checked, then the two counts make the hint. Pass 1 starts with bulls = 0 and all ten tallies at 0.`, compare: null, message: `secret=${secret}, guess=${guess}. Pass 1 finds bulls.` }))

  for (let i = 0; i < n; i++) {
    const same = secret[i] === guess[i]
    frames.push(snap({ phase: 'bull_check', activeLine: 5, pointer: i,
      why: `Position ${i} compares secret ${secret[i]} with guess ${guess[i]}. A bull needs the same digit in the same place.`,
      compare: { left: { label: 'Secret digit', value: secret[i] }, right: { label: 'Guess digit', value: guess[i] }, op: same ? '=' : '≠', verdict: same ? 'Same digit in the same place, so this is a bull.' : 'Different, so the secret digit goes to a tally.' },
      message: `Position ${i}: secret ${secret[i]} against guess ${guess[i]}.` }))
    if (same) {
      bulls += 1
      marks[i] = 'bull'
      frames.push(snap({ phase: 'bull_found', activeLine: 5, pointer: i, why: `Both have ${secret[i]} at position ${i}, so this is a bull. A bull is counted once and is never tallied.`, compare: null, message: `Exact match at ${i}: bulls = ${bulls}.` }))
    } else {
      counts[Number(secret[i])] += 1
      marks[i] = 'tallied'
      frames.push(snap({ phase: 'tally', activeLine: 6, pointer: i, why: `Position ${i} is not a bull, so secret digit ${secret[i]} goes into its tally. Its count is now ${counts[Number(secret[i])]}, ready for pass 2.`, compare: null, message: `Not a bull. Tally secret digit ${secret[i]}: count ${counts[Number(secret[i])]}.` }))
    }
  }

  frames.push(snap({ phase: 'cow_check', activeLine: 7, why: 'Pass 1 is done. Pass 2 uses the unmatched secret digits in the tallies to find cows among the guess digits that were not bulls.', compare: null, message: 'Pass 2 finds cows from the unmatched tallies.' }))

  for (let i = 0; i < n; i++) {
    if (secret[i] === guess[i]) {
      frames.push(snap({ phase: 'cow_check', activeLine: 8, pointer: i, why: `Position ${i} is already a bull from pass 1. It cannot also be a cow, so this step is skipped and the loop moves on.`, compare: null, message: `Position ${i} is already a bull, so skip it.` }))
      continue
    }
    const digit = Number(guess[i])
    frames.push(snap({ phase: 'cow_check', activeLine: 9, pointer: i,
      why: `Guess digit ${guess[i]} at position ${i} needs a spare ${guess[i]} from the secret tallies. The tally for ${guess[i]} holds ${counts[digit]}.`,
      compare: { left: { label: `Spare ${guess[i]} in tally`, value: counts[digit] }, right: { label: 'Needed', value: 0 }, op: counts[digit] > 0 ? '>' : '<=', verdict: counts[digit] > 0 ? 'A spare exists, so this guess digit is a cow.' : 'No spare left, so this guess digit is a miss.' },
      message: `Guess digit ${guess[i]} at ${i}: spare tally ${counts[digit]}.` }))
    if (counts[digit] > 0) {
      counts[digit] -= 1
      cows += 1
      marks[i] = 'cow'
      frames.push(snap({ phase: 'cow_found', activeLine: 9, pointer: i, why: `The spare ${guess[i]} is used for this cow, so one is taken from the tally. ${counts[digit]} spare ${guess[i]} remain for later positions.`, compare: null, message: `A spare ${guess[i]} exists, so cows = ${cows}. Spend it.` }))
    } else {
      marks[i] = 'miss'
    }
  }

  const result = `${bulls}A${cows}B`
  frames.push(snap({ phase: 'done', activeLine: 10, result, why: `The loop stops here because every position has been checked in both passes. The hint is ${result}: ${bulls} bull${bulls === 1 ? '' : 's'} and ${cows} cow${cows === 1 ? '' : 's'}.`, compare: null, message: `Result ${result}: ${bulls} bull${bulls === 1 ? '' : 's'}, ${cows} cow${cows === 1 ? '' : 's'}.` }))
  return { input: { secret, guess }, result, frames }
}

export const code = [
  'FUNCTION getHint(secret, guess)',
  '  bulls ← 0; cows ← 0',
  '  counts ← ten zeros, one per digit 0..9',
  '  FOR i ← 0 TO length − 1',
  '    IF secret[i] = guess[i] THEN bulls ← bulls + 1',
  '    ELSE counts[secret[i]] ← counts[secret[i]] + 1',
  '  FOR i ← 0 TO length − 1',
  '    IF secret[i] = guess[i] THEN CONTINUE',
  '    IF counts[guess[i]] > 0 THEN cows ← cows + 1; counts[guess[i]] ← counts[guess[i]] − 1',
  '  RETURN bulls "A" cows "B"',
]

export const python = `def get_hint(secret, guess):
    bulls = 0
    cows = 0
    counts = [0] * 10
    for i in range(len(secret)):
        if secret[i] == guess[i]:
            bulls += 1
        else:
            counts[int(secret[i])] += 1
    for i in range(len(guess)):
        if secret[i] == guess[i]:
            continue
        d = int(guess[i])
        if counts[d] > 0:
            cows += 1
            counts[d] -= 1
    return f"{bulls}A{cows}B"`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 4, 4: 5, 5: 6, 6: 9, 7: 10, 8: 11, 9: 13, 10: 17 }
