export function parseInput(text) {
  const input = JSON.parse(text)
  if (!input || !Number.isInteger(input.n) || input.n < 2 || input.n > 6) throw new Error('n is an integer from 2 to 6 philosophers.')
  if (!Array.isArray(input.events) || input.events.length < 1 || input.events.length > 20) throw new Error('events is a list of 1 to 20 entries.')
  for (const e of input.events) {
    if (!Array.isArray(e) || (e[0] !== 'hungry' && e[0] !== 'finish') || !Number.isInteger(e[1]) || e[1] < 0 || e[1] >= input.n) {
      throw new Error('Use ["hungry", p] or ["finish", p] with p between 0 and n minus 1.')
    }
  }
  return input
}

export function buildTrace({ n, events }) {
  const holder = Array(n).fill(null)
  const eating = new Set()
  const log = []
  const forksLabel = () => holder.map((h, f) => `fork ${f}: ${h === null ? 'free' : `held by ${h}`}`)
  const frames = [{ phase: 'start', pythonLine: PL('holding = [None]'), activeLine: L('const holding'), state: forksLabel(), message: 'All forks are on the table.',
    why: 'Every fork starts on the table, so no philosopher holds a neighbour fork and nobody has to wait yet.', compare: null }]
  for (const [kind, p] of events) {
    const right = (p + 1) % n
    if (kind === 'hungry') {
      const [first, second] = [p, right].sort((a, b) => a - b)
      // Counted before any fork changes hands, so the comparison reflects the state the decision used.
      const freeForks = [first, second].filter(f => holder[f] === null).length
      const forkCompare = { left: { label: 'Free forks', value: freeForks }, right: { label: 'Forks needed', value: 2 }, op: '=' }
      if (holder[first] === null && holder[second] === null) {
        holder[first] = p
        holder[second] = p
        eating.add(p)
        log.push(`${p} eats`)
        frames.push({ phase: 'eat', pythonLine: PL('holding[first] = holding[second] = p'), activeLine: L('if (holding[first]'), state: forksLabel(), message: `${p} takes forks ${first} and ${second} in order, then eats.`,
          why: `Both neighbouring forks are free, and taking the lower numbered fork ${first} first keeps the order that prevents a circular wait.`,
          compare: { ...forkCompare, verdict: 'Both forks are free, so the philosopher can take them and eat.' } })
      } else {
        log.push(`${p} waits`)
        frames.push({ phase: 'wait', pythonLine: PL('log.append(f"{p} waits")'), activeLine: L('log.push(`${p} waits`)'), state: forksLabel(), message: `${p} waits: a neighbouring fork is taken.`,
          why: `Fork ${holder[first] === null ? second : first} is held by someone else, so ${p} cannot take both forks and must wait.`,
          compare: { ...forkCompare, verdict: 'A neighbouring fork is taken, so the philosopher waits.' } })
      }
    } else {
      if (!eating.has(p)) throw new Error(`Philosopher ${p} is not eating, so there is nothing to finish.`)
      holder[p] = null
      holder[right] = null
      eating.delete(p)
      log.push(`${p} thinks`)
      frames.push({ phase: 'finish', pythonLine: PL('holding[p] = holding[right] = None'), activeLine: L('holding[p] = holding[right]'), state: forksLabel(), message: `${p} puts both forks down.`,
        why: `${p} is done eating, so both neighbouring forks ${p} and ${right} return to the table for the people beside ${p}.`, compare: null })
    }
  }
  frames.push({ phase: 'done', pythonLine: PL('return log'), activeLine: L('return log'), state: forksLabel(), message: 'The event list is finished.',
    why: 'Every event has been applied, so the log records each eat, wait and think in order.', compare: null })
  return { input: { n, events }, result: log, frames }
}

export const code = [
  { line: 1, text: "function diningPhilosophers(n, events) {" },
  { line: 2, text: "  const holding = Array(n).fill(null)" },
  { line: 3, text: "  const eating = new Set()" },
  { line: 4, text: "  const log = []" },
  { line: 5, text: "  for (const [kind, p] of events) {" },
  { line: 6, text: "    const right = (p + 1) % n" },
  { line: 7, text: "    if (kind === 'hungry') {" },
  { line: 8, text: "      const [first, second] = [p, right].sort((a, b) => a - b)" },
  { line: 9, text: "      if (holding[first] === null && holding[second] === null) {" },
  { line: 10, text: "        holding[first] = holding[second] = p" },
  { line: 11, text: "        eating.add(p)" },
  { line: 12, text: "        log.push(`${p} eats`)" },
  { line: 13, text: "      } else {" },
  { line: 14, text: "        log.push(`${p} waits`)" },
  { line: 15, text: "      }" },
  { line: 16, text: "    } else {" },
  { line: 17, text: "      holding[p] = holding[right] = null" },
  { line: 18, text: "      eating.delete(p)" },
  { line: 19, text: "      log.push(`${p} thinks`)" },
  { line: 20, text: "    }" },
  { line: 21, text: "  }" },
  { line: 22, text: "  return log" },
  { line: 23, text: "}" },
].map(c => c)
const L = s => code.findIndex(c => c.text.includes(s)) + 1

export const python = `def dine(n, events):
    holding = [None] * n
    eating = set()
    log = []
    for kind, p in events:
        right = (p + 1) % n
        if kind == "hungry":
            first, second = sorted((p, right))
            if holding[first] is None and holding[second] is None:
                holding[first] = holding[second] = p
                eating.add(p)
                log.append(f"{p} eats")
            else:
                log.append(f"{p} waits")
        else:
            holding[p] = holding[right] = None
            eating.discard(p)
            log.append(f"{p} thinks")
    return log
`
const PL = s => python.split('\n').findIndex(l => l.includes(s)) + 1
