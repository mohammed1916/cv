export const phases = [
  { id: 'start', label: 'Start', description: 'Zero dice make only the empty sum possible.' },
  { id: 'inspect', label: 'Read previous row', description: 'For one sum, read the previous row at the sums that the last face could complete.' },
  { id: 'update', label: 'Write new cell', description: 'Store the count for this sum in the new row.' },
  { id: 'done', label: 'Result', description: 'The last row at the target sum is the answer.' },
]

const MOD = 1000000007
export const code = `function countWays(n, faces, target) {
  let prev = [1, ...Array(target).fill(0)]
  for (let die = 1; die <= n; die++) {
    prev = prev.map((_, s) => { let t = 0; for (let f = 1; f <= faces; f++) if (s - f >= 0) t += prev[s - f]; return t % 1000000007 })
  }
  return prev[target]
}`.split('\n').map((text, index) => ({ line: index + 1, text }))

export const python = `def count_ways(n, faces, target):
    MOD = 1000000007
    prev = [1] + [0] * target
    for die in range(n):
        cur = [0] * (target + 1)
        for s in range(target + 1):
            cur[s] = sum(prev[s - f] for f in range(1, faces + 1) if s - f >= 0) % MOD
        prev = cur
    return prev[target]`

// Line numbers in the JavaScript code and in the Python version of each step.
const L = { base: 2, die: 3, cell: 4, read: 4, swap: 4, ret: 6 }
const PL = { base: 3, die: 4, cell: 6, read: 7, swap: 8, ret: 9 }

export function parseInput(text) {
  let values
  try { values = JSON.parse(text) } catch { throw new Error('Enter a JSON array [dice, faces, target].') }
  if (!Array.isArray(values) || values.length !== 3 || !values.every(Number.isInteger)) throw new Error('Enter exactly three integers: [dice, faces, target].')
  const [dice, faces, target] = values
  if (dice < 1 || dice > 8) throw new Error('Dice count must be from 1 to 8 for the trace.')
  if (faces < 1 || faces > 8) throw new Error('Faces per die must be from 1 to 8 for the trace.')
  if (target < 1 || target > 40) throw new Error('Target must be from 1 to 40 for the trace.')
  return { dice, faces, target }
}

export function buildTrace({ dice, faces, target }) {
  const frames = []
  let prev = Array(target + 1).fill(0)
  prev[0] = 1
  const snapshot = (extra = {}) => ({ dice, faces, target, row: 0, prev: [...prev], cur: null, reads: [], sum: null, ...extra })
  frames.push({ phase: 'start', activeLine: L.base, pythonLine: PL.base, why: 'With zero dice the only reachable total is 0, so the starting row has a 1 at sum 0 and zeros everywhere else. Every later row is built from this one.', compare: null, message: `With zero dice, only sum 0 is possible. That is the starting row.`, snapshot: snapshot() })

  for (let die = 1; die <= dice; die++) {
    const cur = Array(target + 1).fill(0)
    for (let s = 0; s <= target; s++) {
      const reads = []
      let total = 0
      for (let f = 1; f <= faces; f++) if (s - f >= 0) { reads.push(s - f); total += prev[s - f] }
      frames.push({
        phase: 'inspect', activeLine: L.read, pythonLine: PL.read,
        why: reads.length
          ? `The last die shows one face f, so sum ${s} came from sum ${s} - f for each face. The previous row holds the counts for sums ${reads.join(', ')}, and those are added together.`
          : `Sum ${s} is smaller than every face, so no die can finish it and the previous row has nothing to contribute.`,
        compare: { left: { label: 'Sum', value: s }, right: { label: 'Largest face', value: faces }, op: s >= faces ? '>=' : '<', verdict: s >= faces ? 'Every face can be the last one, so each earlier sum is read.' : 'Only faces up to the sum can be the last one.' },
        message: reads.length
          ? `Sum ${s} with ${die} dice: the last die shows one of its faces, so read previous sums ${reads.join(', ')}.`
          : `Sum ${s} with ${die} dice: no face can be the last one, so the count is 0.`,
        snapshot: snapshot({ row: die, cur: [...cur], reads, sum: s }),
      })
      cur[s] = total % MOD
      frames.push({
        phase: 'update', activeLine: s === target ? L.swap : L.read, pythonLine: s === target ? PL.swap : PL.read,
        why: `The sum of those reads is the count of ways to reach ${s} with ${die} dice, so it is written into row ${die} at position ${s}${s === target ? ', which is the target sum' : ''}.`,
        compare: null,
        message: `Store ${cur[s]} for sum ${s} in row ${die}.`,
        snapshot: snapshot({ row: die, cur: [...cur], reads, sum: s }),
      })
    }
    prev = cur
  }
  frames.push({ phase: 'inspect', activeLine: L.die, pythonLine: PL.die, why: `The loop stops here because all ${dice} dice have been added, one row at a time. No more rows are built, so the last row is the one to read.`, compare: null, message: `All ${dice} rows are built.`, snapshot: snapshot({ row: dice, cur: null }) })
  frames.push({ phase: 'done', activeLine: L.ret, pythonLine: PL.ret, why: `The answer is the entry at sum ${target} in the last row, which counts every way the ${dice} dice can add up to ${target}.`, compare: null, message: `After ${dice} dice, ${prev[target]} ways reach sum ${target}.`, snapshot: snapshot({ row: dice, cur: null }) })
  return { input: { dice, faces, target }, result: prev[target], frames }
}
