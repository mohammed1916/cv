// Minimum edits (insert, delete or replace one character) to make a strong password.
// A strong password has 6 to 20 characters, at least one lowercase letter, one uppercase letter,
// one digit, and no three equal characters in a row.
// Official constraints: 1 <= length <= 50; characters are letters, digits, '.' or '!'
// (verified against local-reference raw statement).

export const phases = [
  { id: 'init', label: 'Start', description: 'Read the password and its length.' },
  { id: 'scan_char', label: 'Scan characters', description: 'Mark which character classes (lower, upper, digit) are present.' },
  { id: 'count_missing', label: 'Missing classes', description: 'Count the classes still missing. Each missing class needs at least one edit.' },
  { id: 'find_runs', label: 'Runs of three', description: 'Find each run of equal characters of length 3 or more. A run of length L needs floor(L / 3) replacements.' },
  { id: 'too_short', label: 'Too short', description: 'With fewer than 6 characters, insertions are needed: at least 6 - length edits.' },
  { id: 'length_ok', label: 'Length fits', description: 'Between 6 and 20 characters, replacements fix the runs and can add missing classes.' },
  { id: 'too_long', label: 'Too long', description: 'Above 20 characters, the excess must be deleted first. Deletions also shorten runs.' },
  { id: 'spend_delete', label: 'Spend deletions', description: 'Each run is considered in order: a deletion there removes one required replacement.' },
  { id: 'done', label: 'Complete', description: 'Return the minimum number of edits.' },
]

const CLASSES = { lower: /[a-z]/, upper: /[A-Z]/, digit: /[0-9]/ }

export function parseInput(text) {
  const password = String(text ?? '')
  if (password.length < 1 || password.length > 50) throw new Error('The password needs between 1 and 50 characters.')
  if (!/^[A-Za-z0-9.!]+$/.test(password)) throw new Error('Use only letters, digits, "." or "!".')
  return password
}

function findRuns(password) {
  const runs = []
  let start = 0
  while (start < password.length) {
    let end = start
    while (end < password.length && password[end] === password[start]) end++
    if (end - start >= 3) runs.push({ start, length: end - start })
    start = end
  }
  return runs
}

export function buildTrace(password) {
  const frames = []
  const n = password.length
  const present = { lower: false, upper: false, digit: false }
  let repeats = 0
  let del = Math.max(0, n - 20)
  let runs = []
  let missing = 3
  let edits = 0
  let spend = null
  const snapshot = (fields) => frames.push({
    present: { ...present },
    missing,
    repeats,
    del,
    edits,
    runs: runs.map(run => ({ ...run })),
    spend,
    scanIndex: null,
    ...fields,
  })

  snapshot({ phase: 'init', activeLine: 2, message: `Password "${password}" has ${n} characters.` })

  for (let index = 0; index < n; index++) {
    const char = password[index]
    for (const name of Object.keys(CLASSES)) {
      if (CLASSES[name].test(char)) present[name] = true
    }
    snapshot({ phase: 'scan_char', activeLine: 4, scanIndex: index,
      message: `'${char}' is ${CLASSES.lower.test(char) ? 'lowercase' : CLASSES.upper.test(char) ? 'uppercase' : CLASSES.digit.test(char) ? 'a digit' : 'a symbol'}.` })
  }

  missing = Object.values(present).filter(has => !has).length
  snapshot({ phase: 'count_missing', activeLine: 3, scanIndex: null,
    message: `Missing classes: ${missing}.` })

  runs = findRuns(password)
  for (const run of runs) {
    repeats += Math.floor(run.length / 3)
  }
  snapshot({ phase: 'find_runs', activeLine: 5, scanIndex: null,
    message: runs.length === 0 ? 'No run of three equal characters.'
      : `${runs.length} run${runs.length === 1 ? '' : 's'} of three or more. Replacements needed: ${repeats}.` })

  if (n < 6) {
    const edits2 = Math.max(missing, 6 - n)
    edits = edits2
    snapshot({ phase: 'too_short', activeLine: 6, message: `Too short by ${6 - n}. Edits: max(${missing}, ${6 - n}) = ${edits}.` })
    snapshot({ phase: 'done', activeLine: 10, message: `Done. ${edits} edit${edits === 1 ? '' : 's'}.` })
    return { input: password, result: edits, frames }
  }

  if (n <= 20) {
    edits = Math.max(missing, repeats)
    snapshot({ phase: 'length_ok', activeLine: 7, message: `Length fits. Edits: max(${missing}, ${repeats}) = ${edits}.` })
    snapshot({ phase: 'done', activeLine: 10, message: `Done. ${edits} edit${edits === 1 ? '' : 's'}.` })
    return { input: password, result: edits, frames }
  }

  snapshot({ phase: 'too_long', activeLine: 8, message: `Too long by ${del}. Those ${del} deletions are required edits.` })

  // Deletions are spent first on runs whose length is a multiple of 3 (one deletion saves one
  // replacement), then on runs with length mod 3 = 1 (two deletions save one replacement).
  const order = [...runs.filter(run => run.length % 3 === 0), ...runs.filter(run => run.length % 3 === 1)]
  for (const run of order) {
    const cost = run.length % 3 === 0 ? 1 : 2
    if (del >= cost) {
      del -= cost
      repeats -= 1
      spend = { start: run.start, length: run.length, cost, saved: true }
      snapshot({ phase: 'spend_delete', activeLine: 9,
        message: `Run of ${run.length} at ${run.start}: ${cost} deletion${cost === 1 ? '' : 's'} save one replacement.` })
    } else {
      spend = { start: run.start, length: run.length, cost, saved: false }
      snapshot({ phase: 'spend_delete', activeLine: 9,
        message: `Run of ${run.length} at ${run.start}: not enough deletions left to save a replacement.` })
    }
  }
  // Remaining deletions save one replacement per three deletions.
  const extraSaved = Math.min(repeats, Math.floor(del / 3))
  repeats -= extraSaved
  spend = null
  snapshot({ phase: 'spend_delete', activeLine: 9,
    message: `${del} deletions left: they save ${extraSaved} more replacement${extraSaved === 1 ? '' : 's'} (three each).` })

  edits = (n - 20) + Math.max(missing, repeats)
  snapshot({ phase: 'done', activeLine: 10, message: `Done. ${n - 20} deletions + max(${missing}, ${repeats}) = ${edits} edits.` })
  return { input: password, result: edits, frames }
}

export const code = [
  'FUNCTION strongPasswordEdits(password)',
  '  n ← length(password)',
  '  missing ← 3 minus the classes present (lower, upper, digit)',
  '  FOR each character: mark its class as present',
  '  repeats ← sum of floor(L / 3) over runs of length L ≥ 3',
  '  IF n < 6 THEN RETURN max(missing, 6 − n)',
  '  IF n ≤ 20 THEN RETURN max(missing, repeats)',
  '  del ← n − 20',
  '  spend del on runs with L mod 3 = 0 (1 each), then L mod 3 = 1 (2 each), then 3 per saved repeat',
  '  RETURN (n − 20) + max(missing, repeats left)',
]

export const python = `def strong_password_edits(password):
    n = len(password)
    has_lower = any(c.islower() for c in password)
    has_upper = any(c.isupper() for c in password)
    has_digit = any(c.isdigit() for c in password)
    missing = [has_lower, has_upper, has_digit].count(False)
    runs = []
    i = 0
    while i < n:
        j = i
        while j < n and password[j] == password[i]:
            j += 1
        if j - i >= 3:
            runs.append(j - i)
        i = j
    repeats = sum(length // 3 for length in runs)
    if n < 6:
        return max(missing, 6 - n)
    if n <= 20:
        return max(missing, repeats)
    delete = n - 20
    for length in runs:
        if length % 3 == 0 and delete >= 1:
            delete -= 1
            repeats -= 1
    for length in runs:
        if length % 3 == 1 and delete >= 2:
            delete -= 2
            repeats -= 1
    repeats = max(0, repeats - delete // 3)
    return (n - 20) + max(missing, repeats)`

// Pseudocode line -> Python line, so Python highlights follow the same decision.
export const pythonLineMap = { 1: 1, 2: 2, 3: 6, 4: 3, 5: 16, 6: 17, 7: 19, 8: 21, 9: 22, 10: 31 }
