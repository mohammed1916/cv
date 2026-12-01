const H_WAIT_LINE = 3
const H_BARRIER_LINE = 4
const H_PRINT_LINE = 5
const O_WAIT_LINE = 8
const O_BARRIER_LINE = 9
const O_PRINT_LINE = 10
const START_LINE = 12
const RETURN_LINE = 13
const P = s => python.split('\n').findIndex(l => l.includes(s)) + 1

export function parseInput(text) {
  let input
  try {
    input = JSON.parse(text)
  } catch {
    throw new Error('Input must be JSON, for example {"water":"HHOHOH"}.')
  }
  if (input === null || typeof input !== "object" || Array.isArray(input)) {
    throw new Error('Input must be a JSON object with a "water" key.')
  }
  const { water } = input
  if (typeof water !== "string") throw new Error('"water" must be a string.')
  if (!/^[HO]+$/.test(water)) throw new Error('"water" may contain only the letters H and O.')
  if (water.length % 3 !== 0 || water.length < 3 || water.length > 60) {
    throw new Error('"water" length must be 3n, with n from 1 to 20.')
  }
  const hCount = [...water].filter((c) => c === "H").length
  const oCount = water.length - hCount
  if (hCount !== 2 * (water.length / 3) || oCount !== water.length / 3) {
    throw new Error('"water" must contain exactly 2n H and n O.')
  }
  return { water }
}

// Threads arrive in string order. At most 2 H and 1 O hold permits; the barrier opens when 3 hold permits.
export function buildTrace(input) {
  const { water } = input
  const statuses = [...water].map(() => "pending")
  const frames = []
  const order = []
  const queue = []
  const barrier = []
  let hPermits = 2
  let oPermits = 1

  const snapshot = (phase, activeLine, message, current, extra = {}) => {
    frames.push({
      phase, activeLine, message, current, hPermits, oPermits,
      statuses: [...statuses], printedCount: order.length, result: null, ...extra,
    })
  }

  function releaseGroup() {
    const group = barrier.splice(0, 3).sort((a, b) => (a.type === b.type ? 0 : a.type === "H" ? -1 : 1))
    for (const member of group) {
      order.push(member.type)
      statuses[member.index] = "printed"
      if (member.type === "H") hPermits++
      else oPermits++
      snapshot("release", member.type === "H" ? H_PRINT_LINE : O_PRINT_LINE,
        `Thread ${member.index + 1} prints "${member.type}" and releases its permit.`, member.index, {
          pythonLine: member.type === "H" ? P('out.append("H")') : P('out.append("O")'),
          why: `The barrier now holds a full group of three, so the group prints together. Thread ${member.index + 1} prints "${member.type}" and returns its ${member.type} permit. Inside a group, H prints before O, so each molecule reads HHO.`,
        })
    }
  }

  function tryAdmit() {
    const index = queue.findIndex((t) => (t.type === "H" ? hPermits : oPermits) > 0)
    if (index < 0) return
    const member = queue.splice(index, 1)[0]
    const freeBefore = member.type === "H" ? hPermits : oPermits
    if (member.type === "H") hPermits--
    else oPermits--
    barrier.push(member)
    statuses[member.index] = "barrier"
    snapshot("barrier", member.type === "H" ? H_BARRIER_LINE : O_BARRIER_LINE,
      `Thread ${member.index + 1} holds a ${member.type} permit and waits at the barrier.`, member.index, {
        pythonLine: member.type === "H" ? P("barrier.wait()") : P("o_sem.acquire()") + 1,
        why: `A ${member.type} permit is free, so thread ${member.index + 1} takes it and joins the barrier. The barrier needs ${3 - barrier.length} more thread${3 - barrier.length === 1 ? "" : "s"} before it opens.`,
        compare: { left: { label: `Free ${member.type} permits`, value: freeBefore }, right: { label: "Needed", value: 1 }, op: ">=", verdict: "Enough permits, so the thread enters the barrier." },
      })
    if (barrier.length === 3) releaseGroup()
    tryAdmit()
  }

  [...water].forEach((type, index) => {
    statuses[index] = "arrived"
    snapshot("arrive", START_LINE, `Thread ${index + 1} calls ${type === "H" ? "hydrogen" : "oxygen"}().`, index, {
      pythonLine: P('t.start()'),
      why: `Thread ${index + 1} is the ${type === "H" ? "hydrogen" : "oxygen"} in "${water}" at position ${index + 1}. Threads start in string order, and each one checks for a free permit before it does anything else.`,
    })
    queue.push({ type, index })
    tryAdmit()
    if (statuses[index] !== "barrier" && statuses[index] !== "printed") {
      const free = type === "H" ? hPermits : oPermits
      statuses[index] = "waiting"
      snapshot("wait", type === "H" ? H_WAIT_LINE : O_WAIT_LINE,
        `No ${type === "H" ? "hydrogen" : "oxygen"} permit is free; thread ${index + 1} waits.`, index, {
          pythonLine: P(type === "H" ? "h_sem.acquire()" : "o_sem.acquire()"),
          why: `All ${type === "H" ? "hydrogen" : "oxygen"} permits are in use, so thread ${index + 1} must wait until one is released. It cannot join the barrier yet.`,
          compare: { left: { label: `Free ${type} permits`, value: free }, right: { label: "Needed", value: 1 }, op: "<", verdict: "None free, so the thread waits." },
        })
    }
  })

  const result = order.join("")
  snapshot("done", RETURN_LINE, `Return "${result}".`, null, {
    result, pythonLine: P('return "".join(out)'),
    why: `The loop stops here because every thread has arrived and every full group has printed. The molecules read "${result}".`,
  })
  return { input, result, frames, order }
}

export const python = `import threading


def build_h2o(water):
    out = []
    lock = threading.Lock()
    h_sem = threading.Semaphore(2)
    o_sem = threading.Semaphore(1)
    barrier = threading.Barrier(3)

    def hydrogen():
        h_sem.acquire()
        barrier.wait()
        with lock:
            out.append("H")
        h_sem.release()

    def oxygen():
        o_sem.acquire()
        barrier.wait()
        with lock:
            out.append("O")
        o_sem.release()

    threads = [threading.Thread(target=hydrogen if c == "H" else oxygen) for c in water]
    for t in threads:
        t.start()
    for t in threads:
        t.join()
    return "".join(out)`

export const phases = [
  { id: 'arrive', label: 'Arrive', description: 'A hydrogen or oxygen thread starts.' },
  { id: 'wait', label: 'Wait', description: 'The thread waits for a free permit for its element.' },
  { id: 'barrier', label: 'Barrier', description: 'The thread holds a permit and waits until a full molecule has gathered.' },
  { id: 'release', label: 'Release', description: 'The barrier opens and the group prints its atoms.' },
  { id: 'done', label: 'Return', description: 'Return the released atoms in order.' },
]

export const code = [
  "SHARED hPermits = 2, oPermits = 1, barrier waits for 3 threads",
  "METHOD hydrogen()",
  "    WAIT UNTIL an H permit is free",
  "    WAIT AT the barrier until 3 threads have arrived",
  '    PRINT "H"',
  "    RELEASE the H permit",
  "METHOD oxygen()",
  "    WAIT UNTIL the O permit is free",
  "    WAIT AT the barrier until 3 threads have arrived",
  '    PRINT "O"',
  "    RELEASE the O permit",
  "START one thread per character of water, in order",
  "RETURN the printed text",
].map((text, index) => ({ line: index + 1, text }))

// Maps each pseudocode activeLine used by the frames to its Python line.
export const pythonLineMap = {
  1: 7,
  2: 11,
  3: 12,
  4: 13,
  5: 15,
  6: 16,
  7: 18,
  8: 19,
  9: 20,
  10: 22,
  11: 23,
  12: 25,
  13: 30,
}
