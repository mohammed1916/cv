const START_LINE = 14
const RETURN_LINE = 15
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

// zero() prints 0 before every number. It releases odd() for odd i and even() for even i.
export function buildTrace(input) {
  const { n } = input
  const frames = []
  const tokens = []
  let zeroPermit = true
  let oddPermit = false
  let evenPermit = false

  const snapshot = (phase, activeLine, message, current, pythonLine, why, compare = null) => {
    frames.push({ phase, activeLine, message, why, compare, current, zeroPermit, oddPermit, evenPermit, printedCount: tokens.length, result: null, pythonLine })
  }

  snapshot("start", START_LINE, "Start the zero, odd and even threads.", null, P('t.start()'),
    `We repeat this step until all numbers from 1 to ${n} are printed. Zero goes first, so every number is preceded by a 0, and the odd and even threads wait for the zero thread to release them.`)
  for (let i = 1; i <= n; i++) {
    zeroPermit = false
    snapshot("zero", 3, `Round ${i}: zero acquires its permit.`, "zero", P('zero_sem.acquire()'),
      `Round ${i} of ${n}: zero takes its permit, so zeroPermit is now taken. No other thread may print until zero has printed its 0 and released a number thread.`)
    tokens.push("0")
    snapshot("zero", 4, 'Zero prints "0".', "zero", P('out.append("0")'),
      `Zero prints a 0 before number ${i}. The next step depends on whether ${i} is odd or even.`,
      { left: { label: "i % 2", value: i % 2 }, right: { label: "Odd test", value: 1 }, op: i % 2 === 1 ? "==" : "!=", verdict: i % 2 === 1 ? "Odd, so the odd thread gets the release." : "Even, so the even thread gets the release." })
    const isOdd = i % 2 === 1
    if (isOdd) {
      oddPermit = true
      snapshot("odd", 7, `Odd acquires its permit for ${i}.`, "odd", P('odd_sem.acquire()'),
        `Odd was released for ${i}, which is odd, so oddPermit is available and the odd thread may print ${i}.`)
      oddPermit = false
      tokens.push(String(i))
      snapshot("odd", 8, `Odd prints ${i} and releases zero.`, "odd", P('out.append(str(k))'),
        `Odd prints ${i} and releases zero. That gives zeroPermit back, so the next round can print the next 0.`)
    } else {
      evenPermit = true
      snapshot("even", 11, `Even acquires its permit for ${i}.`, "even", P('even_sem.acquire()'),
        `Even was released for ${i}, which is even, so evenPermit is available and the even thread may print ${i}.`)
      evenPermit = false
      tokens.push(String(i))
      snapshot("even", 12, `Even prints ${i} and releases zero.`, "even", P('even_sem.acquire()') + 1,
        `Even prints ${i} and releases zero. That gives zeroPermit back, so the next round can print the next 0.`)
    }
    zeroPermit = true
  }
  const result = tokens.join("")
  snapshot("done", RETURN_LINE, `Return "${result}".`, null, P('return "".join(out)'),
    `The loop stops here because all ${n} numbers have been handled, so zero has no more turns. The joined output is "${result}".`,
    { left: { label: "Rounds done", value: n }, right: { label: "Total numbers", value: n }, op: "==", verdict: "Every number is printed, so the loop exits." })
  frames[frames.length - 1].result = result
  return { input, result, frames, tokens }
}

export const python = `import threading


def zero_even_odd(n):
    out = []
    zero_sem = threading.Semaphore(1)
    odd_sem = threading.Semaphore(0)
    even_sem = threading.Semaphore(0)

    def zero():
        for i in range(1, n + 1):
            zero_sem.acquire()
            out.append("0")
            if i % 2 == 1:
                odd_sem.release()
            else:
                even_sem.release()

    def odd():
        for k in range(1, n + 1, 2):
            odd_sem.acquire()
            out.append(str(k))
            zero_sem.release()

    def even():
        for k in range(2, n + 1, 2):
            even_sem.acquire()
            out.append(str(k))
            zero_sem.release()

    threads = [threading.Thread(target=zero), threading.Thread(target=odd), threading.Thread(target=even)]
    for t in threads:
        t.start()
    for t in threads:
        t.join()
    return "".join(out)`

export const phases = [
  { id: 'start', label: 'Start', description: 'Start the zero, odd and even threads.' },
  { id: 'zero', label: 'zero', description: 'zero() waits for its permit and prints 0.' },
  { id: 'odd', label: 'odd', description: 'odd() prints the next odd number when released.' },
  { id: 'even', label: 'even', description: 'even() prints the next even number when released.' },
  { id: 'done', label: 'Return', description: 'Return the full sequence.' },
]

export const code = [
  "SHARED zeroPermit = 1, oddPermit = 0, evenPermit = 0",
  "FOR i = 1 TO n in the zero thread",
  "    WAIT UNTIL zeroPermit is available",
  '    PRINT "0"',
  "    IF i is odd, RELEASE oddPermit, ELSE RELEASE evenPermit",
  "FOR each odd k up to n in the odd thread",
  "    WAIT UNTIL oddPermit is available",
  "    PRINT k",
  "    RELEASE zeroPermit",
  "FOR each even k up to n in the even thread",
  "    WAIT UNTIL evenPermit is available",
  "    PRINT k",
  "    RELEASE zeroPermit",
  "START the zero, odd and even threads, then join all three",
  "RETURN the printed text",
].map((text, index) => ({ line: index + 1, text }))

// Maps each pseudocode activeLine used by the frames to its Python line.
export const pythonLineMap = {
  1: 6,
  2: 11,
  3: 12,
  4: 13,
  5: 14,
  6: 20,
  7: 21,
  8: 22,
  9: 23,
  10: 26,
  11: 27,
  12: 28,
  13: 29,
  14: 31,
  15: 36,
}
