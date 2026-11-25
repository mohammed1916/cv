// Elimination bracket: each round pairs the team at position i with the team at the mirrored position,
// writes the pair as "(left,right)", and the pairs become the teams of the next round.

export const phases = [
  { id: 'init', label: 'Start', description: 'List the teams 1 to n in seed order.' },
  { id: 'round', label: 'Round', description: 'Start a round. Each pair of teams becomes one match in the next round.' },
  { id: 'match', label: 'Write match', description: 'Pair the team at position i with the team at the mirrored position, then write it as "(left,right)".' },
  { id: 'done', label: 'Complete', description: 'One bracket string remains. It is the answer.' },
]

// Official constraints are NOT verified against local-reference (the statement is not in the raw archive).
// Recorded from the rule of a power-of-two bracket: n is a power of two and 2 <= n.
// Visual limit: the bracket view draws up to 16 teams.
export const VISUAL_LIMIT = 16

export function parseInput(text) {
  const raw = String(text ?? '').trim()
  if (!/^\d+$/.test(raw)) throw new Error('Enter the number of teams as a whole number, such as 8.')
  const n = Number(raw)
  if (n < 2 || (n & (n - 1)) !== 0) throw new Error('The number of teams must be a power of two, at least 2.')
  if (n > VISUAL_LIMIT) throw new Error(`Visual limit: this view draws up to ${VISUAL_LIMIT} teams.`)
  return n
}

export function buildTrace(n) {
  const frames = []
  let teams = Array.from({ length: n }, (_, i) => String(i + 1))
  let round = 0
  const push = fields => frames.push({ round, teams: [...teams], matchIndex: null, left: null, right: null, newTeams: null, ...fields })

  push({ phase: 'init', activeLine: 2, message: `Teams 1 to ${n} in seed order.` })

  while (teams.length > 1) {
    round++
    push({ phase: 'round', activeLine: 3, message: `Round ${round}: ${teams.length} teams make ${teams.length / 2} matches.` })
    const next = []
    for (let i = 0; i < teams.length / 2; i++) {
      const left = teams[i]
      const right = teams[teams.length - 1 - i]
      const match = `(${left},${right})`
      next.push(match)
      push({ phase: 'match', activeLine: 8, matchIndex: i, left, right, newTeams: [...next],
        message: `Match ${left} against ${right}: write ${match}.` })
    }
    teams = next
  }

  const result = teams[0]
  push({ phase: 'done', activeLine: 10, round, teams: [result], message: `Done. The bracket is ${result}.` })
  return { input: n, result, frames }
}

export const code = [
  'FUNCTION findMatches(n)',
  '  teams ← ["1", "2", ..., "n"]',
  '  WHILE length(teams) > 1',
  '    new ← empty list',
  '    FOR i FROM 0 TO length(teams) / 2 − 1',
  '      left ← teams[i]',
  '      right ← teams[length(teams) − 1 − i]',
  '      APPEND "(" + left + "," + right + ")" TO new',
  '    teams ← new',
  '  RETURN teams[0]',
]

export const python = `class Solution:
    def findMatches(self, n):
        teams = [str(i) for i in range(1, n + 1)]
        while len(teams) > 1:
            new_teams = []
            for i in range(len(teams) // 2):
                left = teams[i]
                right = teams[len(teams) - 1 - i]
                new_teams.append(f"({left},{right})")
            teams = new_teams
        return teams[0]`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 2, 2: 3, 3: 4, 4: 5, 5: 6, 6: 7, 7: 8, 8: 9, 9: 10, 10: 11 }
