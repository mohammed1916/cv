// Counting DP over days. A record is valid when it has at most one absence (A) and never has
// three consecutive lates (L). The state after each day is (absences used a in {0,1}, trailing L run l in {0,1,2}).
// Each day, a present (P) resets l to 0; an absence is allowed only if a = 0; a late extends l up to 2.
//
// Official constraints (checked against the local statement archive): 1 <= n <= 10^5, and the answer is
// returned modulo 10^9 + 7. The solver accepts that whole range; the trace is limited to VISUAL_LIMIT days.

export const MOD = 1000000007
export const VISUAL_LIMIT = 40

export const phases = [
  { id: 'init', label: 'Start', description: 'Before any day there is one empty record: state (0 absences, 0 trailing lates) has 1 way.' },
  { id: 'day', label: 'Next day', description: 'Start a day with an empty table for the next day.' },
  { id: 'present', label: 'Present (P)', description: 'P is always allowed and resets the trailing late run to 0.' },
  { id: 'absent', label: 'Absent (A)', description: 'A is allowed only when no absence has been used yet; it resets the trailing late run.' },
  { id: 'late', label: 'Late (L)', description: 'L extends the trailing late run, which may be at most 2.' },
  { id: 'blocked', label: 'Third L blocked', description: 'Two lates already trail, so another L would make three in a row. Not allowed.' },
  { id: 'end_day', label: 'End of day', description: 'The next-day table replaces the current table.' },
  { id: 'done', label: 'Complete', description: 'Add every state after n days, modulo 10^9 + 7.' },
]

export function parseInput(text) {
  const value = String(text ?? '').trim()
  if (!/^\d+$/.test(value)) throw new Error('Enter n as a whole number, e.g. 9.')
  const n = Number(value)
  if (n < 1 || n > 100000) throw new Error('n must be between 1 and 100000.')
  return n
}

// Unrestricted solver (same recurrence as the trace, no frames).
export function solveAttendance(n) {
  let dp = [[1, 0, 0], [0, 0, 0]]
  for (let day = 0; day < n; day++) {
    const nxt = [[0, 0, 0], [0, 0, 0]]
    for (let a = 0; a < 2; a++) {
      for (let l = 0; l < 3; l++) {
        const ways = dp[a][l]
        if (ways === 0) continue
        nxt[a][0] = (nxt[a][0] + ways) % MOD
        if (a === 0) nxt[1][0] = (nxt[1][0] + ways) % MOD
        if (l < 2) nxt[a][l + 1] = (nxt[a][l + 1] + ways) % MOD
      }
    }
    dp = nxt
  }
  return dp.flat().reduce((sum, ways) => (sum + ways) % MOD, 0)
}

export function buildTrace(n) {
  if (n > VISUAL_LIMIT) throw new Error(`Visual trace limit: ${VISUAL_LIMIT} days at most. The solver itself accepts up to 100000.`)
  const frames = []
  const copy = table => table.map(row => [...row])
  let dp = [[1, 0, 0], [0, 0, 0]]
  const push = fields => frames.push({ day: 0, dp: copy(dp), next: null, source: null, target: null, total: null, message: '', why: '', compare: null, ...fields })

  push({ phase: 'init', activeLine: 2, why: `We add one day at a time and repeat the same three choices until the record has ${n} day${n === 1 ? '' : 's'}. Before day 1 there is only the empty record, so its state (0 absences, 0 trailing lates) has exactly 1 way.`, message: 'Empty record: state (absences 0, trailing L 0) has 1 way.' })
  for (let day = 1; day <= n; day++) {
    const nxt = [[0, 0, 0], [0, 0, 0]]
    push({ phase: 'day', activeLine: 4, day, next: copy(nxt), why: `Day ${day} extends every record of length ${day - 1} by one symbol, so the next table starts empty and is filled from the current one.`, message: `Day ${day}: build the table for the next day.` })
    for (let a = 0; a < 2; a++) {
      for (let l = 0; l < 3; l++) {
        const ways = dp[a][l]
        if (ways === 0) continue
        nxt[a][0] = (nxt[a][0] + ways) % MOD
        push({ phase: 'present', activeLine: 6, day, source: [a, l], target: [a, 0], next: copy(nxt), why: `Present never breaks a rule, so the ${ways} way(s) in (${a}, ${l}) all stay valid. Present also resets the late run, so they land in (${a}, 0).`,
          message: `From (absences ${a}, trailing L ${l}) with ${ways} way(s): P gives (${a}, 0).` })
        if (a === 0) {
          nxt[1][0] = (nxt[1][0] + ways) % MOD
          push({ phase: 'absent', activeLine: 7, day, source: [a, l], target: [1, 0], next: copy(nxt), why: `Only one absence is allowed in a whole record. This state has used ${a}, so this A is the first and is allowed. The late run resets to 0.`, compare: { left: { label: 'Absences used', value: a }, right: { label: 'Allowed', value: 1 }, op: '<', verdict: 'Under the limit, so A is allowed.' },
            message: `A is allowed (no absence yet): (${a}, ${l}) gives (1, 0).` })
        }
        if (l < 2) {
          nxt[a][l + 1] = (nxt[a][l + 1] + ways) % MOD
          push({ phase: 'late', activeLine: 8, day, source: [a, l], target: [a, l + 1], next: copy(nxt), why: `The trailing late run is ${l}, below the maximum of 2, so one more L keeps the record valid. The run grows to ${l + 1}.`, compare: { left: { label: 'Trailing lates', value: l }, right: { label: 'Max run', value: 2 }, op: '<', verdict: 'Under the limit, so this L is allowed.' },
            message: `L extends the run: (${a}, ${l}) gives (${a}, ${l + 1}).` })
        } else {
          push({ phase: 'blocked', activeLine: 8, day, source: [a, l], target: null, next: copy(nxt), why: `The loop stops adding L from (${a}, ${l}) here. The run is already 2, so a third late in a row would break the rule, and this branch is skipped.`, compare: { left: { label: 'Trailing lates', value: l }, right: { label: 'Max run', value: 2 }, op: '>=', verdict: 'At the limit, so a third L is blocked.' },
            message: `(${a}, ${l}) cannot take L: that would be three lates in a row.` })
        }
      }
    }
    dp = nxt
    push({ phase: 'end_day', activeLine: 9, day, dp: copy(dp), next: copy(nxt), why: `Every state of day ${day} has been extended, so the loop over states is finished. The next-day table now holds the records of length ${day}${day === n ? `, which is the requested length, so the day loop stops` : ''}.`, message: `End of day ${day}: ${dp.flat().reduce((s, w) => (s + w) % MOD, 0)} valid prefixes (mod 10^9 + 7).` })
  }

  const result = dp.flat().reduce((sum, ways) => (sum + ways) % MOD, 0)
  push({ phase: 'done', activeLine: 10, day: n, dp: copy(dp), total: result, why: `The day loop stops after day ${n}, so the table counts every valid record of length ${n}. Adding its six states gives the answer, modulo 10^9 + 7.`, message: `Done. ${result} valid records (mod 10^9 + 7).` })
  return { input: n, result, frames }
}

export const code = [
  'FUNCTION checkRecord(n)',
  '  dp[a][l] ← 0 for a in {0, 1}, l in {0, 1, 2}; dp[0][0] ← 1',
  '  FOR day FROM 1 TO n',
  '    nxt[a][l] ← 0 for all states',
  '    FOR EACH state (a, l) with dp[a][l] > 0',
  '      nxt[a][0] += dp[a][l]                 // Present',
  '      IF a = 0 THEN nxt[1][0] += dp[a][l]   // Absent',
  '      IF l < 2 THEN nxt[a][l + 1] += dp[a][l]   // Late; a third L is blocked',
  '    dp ← nxt, each value taken modulo 10^9 + 7',
  '  RETURN sum of dp, modulo 10^9 + 7',
]

export const python = `def check_record(n):
    MOD = 10**9 + 7
    dp = [[0] * 3 for _ in range(2)]
    dp[0][0] = 1
    for day in range(n):
        nxt = [[0] * 3 for _ in range(2)]
        for a in range(2):
            for l in range(3):
                ways = dp[a][l]
                if ways == 0:
                    continue
                nxt[a][0] = (nxt[a][0] + ways) % MOD
                if a == 0:
                    nxt[1][0] = (nxt[1][0] + ways) % MOD
                if l < 2:
                    nxt[a][l + 1] = (nxt[a][l + 1] + ways) % MOD
        dp = nxt
    return sum(sum(row) for row in dp) % MOD`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 1, 2: 4, 3: 5, 4: 6, 5: 8, 6: 12, 7: 13, 8: 15, 9: 17, 10: 18 }
