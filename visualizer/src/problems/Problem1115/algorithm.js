const FOO_WAIT_LINE = 3
const FOO_PRINT_LINE = 4
const BAR_WAIT_LINE = 7
const BAR_PRINT_LINE = 8
const START_LINE = 10
const RETURN_LINE = 11
const P = s => python.split('\n').findIndex(l => l.includes(s)) + 1

export function parseInput(text) {
  let input
  try {
    input = JSON.parse(text)
  } catch {
    throw new Error('Input must be JSON, for example {"n":2}.')
  }
  if (input === null || typeof input !== "object" || Array.isArray(input)) {
    throw new Error('Input must be a JSON object with an "n" key.')
  }
  const { n } = input
  if (!Number.isInteger(n)) throw new Error('"n" must be an integer.')
  if (n < 1 || n > 1000) throw new Error('"n" must be between 1 and 1000.')
  return { n }
}

// foo() and bar() alternate through two permits: fooPermit starts available, barPermit starts empty.
export function buildTrace(input) {
  const { n } = input
  const frames = []
  const tokens = []
  let fooPermit = true
  let barPermit = false

  const snapshot = (phase, activeLine, message, round, pythonLine, why, compare = null) => {
    frames.push({ phase, activeLine, message, why, compare, round, fooPermit, barPermit, printedCount: tokens.length, result: null, pythonLine })
  }

  snapshot("setup", 1, "Set fooPermit to 1 and barPermit to 0.", 0, P('foo_sem = threading.Semaphore(1)'),
    `We alternate foo and bar, repeating until all ${n} rounds are printed. Setup gives fooPermit to foo first, so foo prints first, and leaves barPermit empty so bar must wait for foo.`)
  snapshot("start", START_LINE, "Start the foo thread and the bar thread.", 0, P('t.start()'),
    "Both threads start. Foo can run at once because its permit is available; bar blocks on its empty permit until foo releases it.")
  for (let round = 1; round <= n; round++) {
    fooPermit = false
    snapshot("foo", FOO_WAIT_LINE, `Round ${round}: foo acquires its permit.`, round, P('foo_sem.acquire()'),
      `Round ${round} of ${n} is still to run, so the loop continues. Foo takes its permit, so fooPermit is now taken and no second foo can print before bar answers.`,
      { left: { label: "Round", value: round }, right: { label: "Total rounds", value: n }, op: "<=", verdict: "Within the total, so this round runs." })
    tokens.push("foo")
    barPermit = true
    snapshot("foo", FOO_PRINT_LINE, `Foo prints "foo" and releases bar.`, round, P('out.append("foo")'),
      `Foo prints "foo" for round ${round}. Releasing bar sets barPermit to available, which lets bar print the matching "bar".`)
    barPermit = false
    snapshot("bar", BAR_WAIT_LINE, `Round ${round}: bar acquires its permit.`, round, P('bar_sem.acquire()'),
      `Bar takes the permit that foo just released, so barPermit is now taken. Bar may print only because foo has printed first in this round.`)
    tokens.push("bar")
    fooPermit = true
    snapshot("bar", BAR_PRINT_LINE, `Bar prints "bar" and releases foo.`, round, P('out.append("bar")'),
      `Bar prints "bar" and gives fooPermit back. Round ${round} is complete with ${round * 2} printed words, so the next round may begin.`)
  }
  const result = tokens.join("")
  snapshot("done", RETURN_LINE, `Return "${result}".`, n, P('return "".join(out)'),
    `The loop stops here because all ${n} rounds have printed, and the permits have returned to their starting order. The joined output is "${result}".`,
    { left: { label: "Rounds printed", value: n }, right: { label: "Total rounds", value: n }, op: "==", verdict: "Every round has run, so the loop exits." })
  frames[frames.length - 1].result = result
  return { input, result, frames, tokens }
}

export const python = `import threading


def foo_bar(n):
    out = []
    foo_sem = threading.Semaphore(1)
    bar_sem = threading.Semaphore(0)

    def foo():
        for _ in range(n):
            foo_sem.acquire()
            out.append("foo")
            bar_sem.release()

    def bar():
        for _ in range(n):
            bar_sem.acquire()
            out.append("bar")
            foo_sem.release()

    threads = [threading.Thread(target=foo), threading.Thread(target=bar)]
    for t in threads:
        t.start()
    for t in threads:
        t.join()
    return "".join(out)`

export const phases = [
  { id: 'setup', label: 'Setup', description: 'Create the two permits.' },
  { id: 'start', label: 'Start', description: 'Start both threads.' },
  { id: 'foo', label: 'foo', description: 'The foo thread waits for its permit, prints foo, and releases bar.' },
  { id: 'bar', label: 'bar', description: 'The bar thread waits for its permit, prints bar, and releases foo.' },
  { id: 'done', label: 'Return', description: 'Return the printed text.' },
]

export const code = `const fooPermit = new Semaphore(1)
const barPermit = new Semaphore(0)
  await fooPermit.acquire()
  print("foo")
  barPermit.release()
  // bar thread
  await barPermit.acquire()
  print("bar")
  fooPermit.release()
  // start both threads, then join them
  // return the printed text`.split('\n').map((text, index) => ({ line: index + 1, text }))

// Maps each pseudocode activeLine used by the frames to its Python line.
export const pythonLineMap = {
  1: 6,
  2: 10,
  3: 11,
  4: 12,
  5: 13,
  6: 16,
  7: 17,
  8: 18,
  9: 19,
  10: 21,
  11: 26,
}
