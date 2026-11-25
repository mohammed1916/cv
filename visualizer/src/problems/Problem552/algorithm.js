// Dynamic programming over (absences so far, trailing late run). Each day extends every state.
const MOD = 1000000007
const VISUAL_MAX_DAYS = 40

export const phases = [
  { id: 'init', label: 'Start', description: 'Only the empty record exists: dp[0][0] = 1.' },
  { id: 'day', label: 'Next day', description: 'Build the table nxt for one more day from every non-zero state.' },
  { id: 'present', label: 'Present', description: 'Mark present: the absence count stays, the late run resets to 0.' },
  { id: 'absent', label: 'Absent', description: 'Mark absent (only while fewer than 2 absences): count + 1, late run resets to 0.' },
  { id: 'late', label: 'Late', description: 'Mark late (only while the late run is below 2): late run + 1.' },
  { id: 'commit', label: 'Commit', description: 'The new table becomes the current table for the next day.' },
  { id: 'sum', label: 'Sum', description: 'Add every state of the final table modulo 1e9+7.' },
  { id: 'done', label: 'Complete', description: 'Return the count of rewardable records.' },
  { id: 'error', label: 'Invalid', description: 'The input is not a valid record length.' },
]

// Official constraint: 1 <= n <= 100000. The visual walkthrough is capped at 40 days.
export function parseInput(text) {
  const raw = String(text ?? '').trim()
  if (!/^\d+$/.test(raw)) throw new Error('n must be a positive integer.')
  const n = Number(raw)
  if (n < 1 || n > 100000) throw new Error('The problem allows 1 <= n <= 100000.')
  if (n > VISUAL_MAX_DAYS) throw new Error(`Visual limit: the walkthrough shows n up to ${VISUAL_MAX_DAYS}.`)
  return n
}

// Solver without frames, used by tests for larger n.
export function countRecords(n) {
  let dp = [[1, 0, 0], [0, 0, 0]]
  for (let day = 0; day < n; day++) {
    const nxt = [[0, 0, 0], [0, 0, 0]]
    for (let a = 0; a < 2; a++) {
      for (let l = 0; l < 3; l++) {
        const ways = dp[a][l]
        if (!ways) continue
        nxt[a][0] = (nxt[a][0] + ways) % MOD
        if (a < 1) nxt[a + 1][0] = (nxt[a + 1][0] + ways) % MOD
        if (l < 2) nxt[a][l + 1] = (nxt[a][l + 1] + ways) % MOD
      }
    }
    dp = nxt
  }
  return (dp[0][0] + dp[0][1] + dp[0][2] + dp[1][0] + dp[1][1] + dp[1][2]) % MOD
}

const cloneDp = dp => dp.map(row => [...row])

export function buildTrace(n) {
  const frames = []
  let dp = [[1, 0, 0], [0, 0, 0]]
  const push = fields => frames.push({ ...fields, n, day: fields.day ?? 0, dp: cloneDp(dp), nxt: fields.nxt ? cloneDp(fields.nxt) : null, changed: fields.changed ?? [] })

  push({ phase: 'init', activeLine: 3, message: `n = ${n}. dp[0][0] = 1: one way to have an empty record.`, changed: [[0, 0]] })

  for (let day = 1; day <= n; day++) {
    const nxt = [[0, 0, 0], [0, 0, 0]]
    push({ phase: 'day', activeLine: 5, day, nxt, message: `Day ${day} of ${n}: start an all-zero table for the next day.` })
    for (let a = 0; a < 2; a++) {
      for (let l = 0; l < 3; l++) {
        const ways = dp[a][l]
        if (!ways) continue
        push({ phase: 'day', activeLine: 6, day, nxt, changed: [[a, l]],
          message: `State a=${a}, late run=${l} holds ${ways} way(s). Extend it by each day type.` })
        nxt[a][0] = (nxt[a][0] + ways) % MOD
        push({ phase: 'present', activeLine: 7, day, nxt, changed: [[a, 0]],
          message: `Present: add ${ways} to nxt[a=${a}][late=0].` })
        if (a < 1) {
          nxt[a + 1][0] = (nxt[a + 1][0] + ways) % MOD
          push({ phase: 'absent', activeLine: 8, day, nxt, changed: [[a + 1, 0]],
            message: `Absent: add ${ways} to nxt[a=${a + 1}][late=0].` })
        }
        if (l < 2) {
          nxt[a][l + 1] = (nxt[a][l + 1] + ways) % MOD
          push({ phase: 'late', activeLine: 9, day, nxt, changed: [[a, l + 1]],
            message: `Late: add ${ways} to nxt[a=${a}][late=${l + 1}].` })
        }
      }
    }
    dp = nxt
    push({ phase: 'commit', activeLine: 10, day, changed: nxt.flatMap((row, a) => row.map((_, l) => [a, l])),
      message: `Day ${day} committed. The table now counts records of length ${day}.` })
  }

  const total = countRecords(n)
  push({ phase: 'sum', activeLine: 11, day: n, changed: [], message: 'Add every state of the final table, modulo 1e9+7.' })
  push({ phase: 'done', activeLine: 11, day: n, changed: [], result: total, message: `Done. ${total} rewardable records of length ${n}.` })
  return { input: n, result: total, frames }
}

export const code = [
  'FUNCTION checkRecord(n)',
  '  MOD ← 1000000007',
  '  dp[a][l] ← 0 for a in 0..1, l in 0..2; dp[0][0] ← 1',
  '  FOR day ← 1 TO n',
  '    nxt ← all zeros',
  '    FOR EACH (a, l) WITH ways = dp[a][l] > 0',
  '      PRESENT: nxt[a][0] += ways',
  '      ABSENT when a < 1: nxt[a+1][0] += ways',
  '      LATE when l < 2: nxt[a][l+1] += ways',
  '    dp ← nxt (mod MOD)',
  '  RETURN sum of dp (mod MOD)',
]

export const python = `def checkRecord(n):
    MOD = 10**9 + 7
    dp = [[0] * 3 for _ in range(2)]
    dp[0][0] = 1
    for _ in range(n):
        nxt = [[0] * 3 for _ in range(2)]
        for a in range(2):
            for l in range(3):
                ways = dp[a][l]
                if not ways:
                    continue
                nxt[a][0] = (nxt[a][0] + ways) % MOD
                if a < 1:
                    nxt[a + 1][0] = (nxt[a + 1][0] + ways) % MOD
                if l < 2:
                    nxt[a][l + 1] = (nxt[a][l + 1] + ways) % MOD
        dp = nxt
    return sum(sum(row) for row in dp) % MOD`

export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 5, 5: 6, 6: 8, 7: 12, 8: 14, 9: 16, 10: 17, 11: 18 }
