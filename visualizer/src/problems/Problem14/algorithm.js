// Horizontal scanning: walk down the first string one column at a time, and stop at the first
// column where some string is too short or holds a different character.

export const phases = [
  { id: 'init', label: 'Start', description: 'Check whether the list is empty, then begin with column 0 of the first string.' },
  { id: 'check_col', label: 'Pick column', description: 'Take the character of the first string at this column as the candidate.' },
  { id: 'check_row', label: 'Check string', description: 'Look at the next string at the same column.' },
  { id: 'out_of_bounds', label: 'String too short', description: 'This string ends before the column, so the prefix stops before the column.' },
  { id: 'compare_char', label: 'Compare characters', description: 'Compare the candidate character with the same position in this string.' },
  { id: 'mismatch', label: 'Mismatch', description: 'The characters differ, so the prefix stops before this column.' },
  { id: 'col_complete', label: 'Column shared', description: 'Every string agrees at this column, so the prefix grows by one character.' },
  { id: 'done', label: 'Return prefix', description: 'Return the confirmed prefix.' },
]

// Official constraints: 1 <= strs.length <= 200, 0 <= strs[i].length <= 200, lowercase English letters only.
export function parseInput(raw) {
  let input
  try {
    input = JSON.parse(raw)
  } catch {
    throw new Error('Enter a JSON object such as {"strs": ["harbor", "harness", "hard"]}.')
  }
  const strs = input?.strs
  if (!input || typeof input !== 'object' || Array.isArray(input) || !Array.isArray(strs)) {
    throw new Error('Enter a JSON object with a "strs" array.')
  }
  if (strs.length < 1 || strs.length > 200) throw new Error('strs must hold 1 to 200 strings.')
  if (strs.some(word => typeof word !== 'string' || word.length > 200 || !/^[a-z]*$/.test(word))) {
    throw new Error('Each string must be 0 to 200 lowercase letters.')
  }
  return { strs }
}

export function buildTrace({ strs }) {
  const frames = []
  const first = strs[0] ?? ''
  const push = (phase, activeLine, fields, message) => frames.push({
    phase, activeLine, message, why: null, compare: null, col: null, row: null, prefix: '', ch: null, rowChar: null, ...fields,
  })

  if (strs.length === 0) {
    push('done', 2, { prefix: '', why: 'With no strings there is nothing to share, so the prefix is empty.' }, 'No strings: the answer is the empty string.')
    return { input: { strs }, result: '', frames }
  }

  push('init', 2, { prefix: '', why: `strs[0] = "${first}" is the candidate, so its ${first.length} column(s) are checked against the other ${strs.length - 1} string(s).` },`Start with ${strs.length} string(s). The candidate comes from strs[0].`)

  for (let col = 0; col < first.length; col++) {
    const ch = first[col]
    push('check_col', 4, { col, prefix: first.slice(0, col), ch, why: `Column ${col} of strs[0] holds '${ch}', so every other string must also hold '${ch}' at column ${col}.` }, `Column ${col}: the candidate character is '${ch}' from strs[0].`)
    for (let row = 1; row < strs.length; row++) {
      push('check_row', 5, { col, row, prefix: first.slice(0, col), ch, why: `strs[${row}] must be checked at column ${col} before '${ch}' can join the prefix.` }, `Check strs[${row}] at column ${col}.`)
      if (col >= strs[row].length) {
        push('out_of_bounds', 6, { col, row, prefix: first.slice(0, col), ch, why: `strs[${row}] has length ${strs[row].length}, which is not past column ${col}, so it has no character there and the prefix ends.`, compare: { left: { label: 'Column', value: col }, right: { label: `Length of strs[${row}]`, value: strs[row].length }, op: '>=', verdict: 'That string is too short here, so the prefix stops before this column.' } }, `strs[${row}] has length ${strs[row].length}, so column ${col} does not exist there.`)
        push('done', 6, { prefix: first.slice(0, col), why: `The prefix stops before column ${col}, so it is the first ${col} character(s) of strs[0].` },`Stop: the prefix is "${first.slice(0, col)}".`)
        return { input: { strs }, result: first.slice(0, col), frames }
      }
      const rowChar = strs[row][col]
      if (rowChar !== ch) {
        push('mismatch', 6, { col, row, prefix: first.slice(0, col), ch, rowChar, why: `strs[${row}][${col}] is '${rowChar}', not '${ch}', so column ${col} cannot join the prefix.`, compare: { left: { label: 'Candidate', value: ch }, right: { label: `strs[${row}][${col}]`, value: rowChar }, op: '≠', verdict: 'The characters differ, so the prefix stops before this column.' } }, `'${ch}' and '${rowChar}' differ, so the prefix is "${first.slice(0, col)}".`)
        push('done', 6, { prefix: first.slice(0, col), why: `The prefix stops before column ${col}, so it is the first ${col} character(s) of strs[0].` },`Stop: the prefix is "${first.slice(0, col)}".`)
        return { input: { strs }, result: first.slice(0, col), frames }
      }
      push('compare_char', 6, { col, row, prefix: first.slice(0, col), ch, rowChar, why: `strs[${row}][${col}] is '${rowChar}', matching '${ch}', so strs[${row}] keeps column ${col} shared.`, compare: { left: { label: 'Candidate', value: ch }, right: { label: `strs[${row}][${col}]`, value: rowChar }, op: '=', verdict: 'They match, so the column stays shared.' } }, `'${ch}' matches strs[${row}][${col}].`)
    }
    push('col_complete', 3, { col, prefix: first.slice(0, col + 1), why: `Every string has '${ch}' at column ${col}, so '${ch}' joins the prefix, which now has ${col + 1} character(s).` }, `Every string has '${ch}' at column ${col}. Prefix is now "${first.slice(0, col + 1)}".`)
  }

  push('done', 7, { prefix: first, why: `All ${first.length} column(s) of strs[0] matched in every string, so the whole "${first}" is the common prefix.` }, `Every character of strs[0] is shared, so the prefix is "${first}".`)
  return { input: { strs }, result: first, frames }
}

export const code = [
  'FUNCTION longestCommonPrefix(strs)',
  '  IF strs is empty THEN RETURN ""',
  '  FOR col ← 0 TO length(strs[0]) - 1',
  '    ch ← strs[0][col]',
  '    FOR row ← 1 TO length(strs) - 1',
  '      IF col = length(strs[row]) OR strs[row][col] ≠ ch THEN RETURN strs[0][0..col)',
  '  RETURN strs[0]',
]

export const python = `def longestCommonPrefix(strs):
    if not strs:
        return ""
    for col in range(len(strs[0])):
        ch = strs[0][col]
        for row in range(1, len(strs)):
            if col == len(strs[row]) or strs[row][col] != ch:
                return strs[0][:col]
    return strs[0]`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 4, 4: 5, 5: 6, 6: 7, 7: 9 }
