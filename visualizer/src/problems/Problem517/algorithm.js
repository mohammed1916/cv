// Prefix balance: after machine i, the running sum of (dresses - average) is the net number of
// dresses that must cross the boundary between machine i and machine i+1. Each boundary's
// crossing needs |prefix| moves, and a machine that is far above average needs its own surplus moved out.

export const VISUAL_LIMIT = 16

export const phases = [
  { id: 'init', label: 'Start', description: 'Read the machines and start with an empty result.' },
  { id: 'check', label: 'Check divisibility', description: 'Every machine must end with the same count, so the total must divide evenly.' },
  { id: 'setup', label: 'Set target', description: 'Compute the target average and reset the running balance and the answer.' },
  { id: 'machine', label: 'Machine balance', description: 'Update the prefix balance with this machine and compare the two kinds of required flow.' },
  { id: 'done', label: 'Complete', description: 'Return the largest required flow, or -1 when the total cannot be split evenly.' },
]

// Official constraints (unverified against raw statement): at least one machine, non-negative counts.
// Visual limit: the picture draws at most 16 machines; the Python solution has no such limit.
export function parseInput(text) {
  let machines
  try {
    machines = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter a JSON array such as [1,0,5].')
  }
  if (!Array.isArray(machines) || machines.length === 0) throw new Error('machines must be a non-empty array, e.g. [1,0,5].')
  if (!machines.every(value => Number.isInteger(value) && value >= 0)) throw new Error('machines must contain non-negative integers.')
  if (machines.length > VISUAL_LIMIT) throw new Error(`Visual limit: at most ${VISUAL_LIMIT} machines are drawn.`)
  return machines
}

export function buildTrace(machines) {
  const frames = []
  const n = machines.length
  const total = machines.reduce((sum, value) => sum + value, 0)
  const push = fields => frames.push({
    machines: [...machines],
    avg: null,
    total,
    i: -1,
    diff: null,
    prefix: 0,
    ops: 0,
    balance: [],
    ...fields,
  })

  push({ phase: 'init', activeLine: 2, why: `The ${n} machines hold ${total} dress(es) together. Only that total and the machine count decide whether a balance is possible.`, message: `Read ${n} machine${n === 1 ? '' : 's'} holding ${total} dress${total === 1 ? '' : 'es'} in total.` })

  if (total % n !== 0) {
    push({ phase: 'check', activeLine: 3, why: `${total} is not divisible by ${n}, so no common count exists. The function returns -1 here and the loop never starts.`, message: `${total} is not divisible by ${n}, so the machines cannot all end with the same count.` })
    push({ phase: 'done', activeLine: 3, why: 'The stop happens at the divisibility check: the answer -1 is returned before any machine is processed.', message: 'Done. The answer is -1, because the return happens on the divisibility check.' })
    return { input: machines, result: -1, frames }
  }

  push({ phase: 'check', activeLine: 3, why: `${total} divides evenly by ${n}, so every machine can end with the same count of ${total / n}.`, message: `${total} divides evenly by ${n}, so every machine can end with the same count.` })
  const avg = total / n
  push({ phase: 'setup', activeLine: 4, avg, why: `Each machine must end with the average ${avg}. The running prefix and the answer start at 0 before the loop scans the machines.`, message:`Target per machine avg = ${total} / ${n} = ${avg}. Start ops = 0 and prefix = 0.` })

  let ops = 0
  let prefix = 0
  const balance = []
  machines.forEach((value, i) => {
    const diff = value - avg
    push({ phase: 'machine', activeLine: 6, avg, i, diff, prefix, ops, balance: [...balance],
      why: `Machine ${i} holds ${value}, so it is ${diff} above (positive) or below (negative) the average ${avg}.`,
      message: `Machine ${i} holds ${value}: diff = ${value} - ${avg} = ${diff}.` })
    prefix += diff
    balance.push(prefix)
    push({ phase: 'machine', activeLine: 7, avg, i, diff, prefix, ops, balance: [...balance],
      why: `Add the difference to the running balance: ${prefix} dresses must cross the boundary after machine ${i} in total.`,
      message: `prefix = ${prefix}: net dresses that must cross the boundary after machine ${i}.` })
    const previousOps = ops
    ops = Math.max(ops, Math.abs(prefix), diff)
    push({ phase: 'machine', activeLine: 8, avg, i, diff, prefix, ops, balance: [...balance],
      compare: { left: { label: '|prefix|', value: Math.abs(prefix) }, right: { label: 'diff', value: diff }, op: 'max', verdict: `The larger of these, with the earlier best ${previousOps}, becomes ops = ${ops}.` },
      why: `Keep the largest requirement seen so far. Here the boundary flow |${prefix}| and this machine's surplus ${diff} are compared with ${previousOps}; the largest is ${ops}.`,
      message: `ops = max(ops, |${prefix}|, ${diff}) = ${ops}.` })
  })

  push({ phase: 'done', activeLine: 9, avg, i: n, diff: null, prefix, ops, balance: [...balance],
    why: `The loop stops here because every machine has been scanned. The largest required flow ${ops} is the minimum number of operations.`,
    message:`Done. Minimum operations: ${ops}.` })
  return { input: machines, result: ops, frames }
}

export const code = [
  'FUNCTION minOperations(machines)',
  '  n ← length(machines); total ← sum(machines)',
  '  IF total mod n ≠ 0 THEN RETURN -1',
  '  avg ← total / n; ops ← 0; prefix ← 0',
  '  FOR EACH m IN machines',
  '    diff ← m - avg',
  '    prefix ← prefix + diff',
  '    ops ← max(ops, |prefix|, diff)',
  '  RETURN ops',
]

export const python = `def find_min_operations(machines):
    n = len(machines)
    total = sum(machines)
    if total % n != 0:
        return -1
    avg = total // n
    ops = 0
    prefix = 0
    for m in machines:
        diff = m - avg
        prefix += diff
        ops = max(ops, abs(prefix), diff)
    return ops`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 4, 4: 6, 5: 9, 6: 10, 7: 11, 8: 12, 9: 13 }
