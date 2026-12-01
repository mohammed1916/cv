// Monotonic stack of indices with decreasing temperatures. A warmer day resolves every colder day on top of the stack.
export const phases = [
  { id: 'init', label: 'Start', description: 'Create the answer array of zeros and an empty stack of day indices.' },
  { id: 'iterate', label: 'Next day', description: 'Read day i and its temperature t.' },
  { id: 'compare', label: 'Compare with top', description: 'If the top day is colder than t, day i is its first warmer day.' },
  { id: 'pop', label: 'Pop', description: 'Remove the colder top day j from the stack.' },
  { id: 'resolve', label: 'Resolve wait', description: 'The wait for day j is i - j days.' },
  { id: 'push', label: 'Push', description: 'Day i still needs a warmer day, so push its index.' },
  { id: 'done', label: 'Return', description: 'Days left on the stack never see a warmer day, so they keep 0.' },
]

// Official constraints: 1 <= temperatures.length <= 10^5 and 30 <= temperatures[i] <= 100.
// Visual limit (labelled): the trace copies the whole stack and answer per step, so it shows at most 200 days.
export const VISUAL_DAY_LIMIT = 200

export function parseInput(text) {
  let temps
  try {
    temps = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Input must be a JSON array of temperatures, for example [73,74,75,71].')
  }
  if (!Array.isArray(temps)) throw new Error('Input must be an array.')
  if (temps.length < 1 || temps.length > 100000) throw new Error('The array must have between 1 and 100000 days.')
  if (!temps.every(t => Number.isInteger(t) && t >= 30 && t <= 100)) throw new Error('Each temperature must be an integer from 30 to 100.')
  if (temps.length > VISUAL_DAY_LIMIT) throw new Error(`This visual traces at most ${VISUAL_DAY_LIMIT} days (visual limit; the problem allows more).`)
  return temps
}

export function buildTrace(temps) {
  const n = temps.length
  const res = Array(n).fill(0)
  const stack = []
  const frames = []
  let i = -1
  let popped = []
  const snap = fields => frames.push({
    i, temps: [...temps], res: [...res], stack: [...stack], popped: [...popped], j: null, t: null, ...fields,
  })

  snap({ phase: 'init', activeLine: 2, why: 'We do this step and repeat for each day: pop every colder day waiting on the stack and record its wait, then push today. This stops after the last day, and days still on the stack keep 0. Here the answer starts as zeros and the stack is empty.', message: `Start with ${n} zeros and an empty stack.` })
  for (i = 0; i < n; i++) {
    const t = temps[i]
    snap({ phase: 'iterate', activeLine: 3, t, popped: [], why: `Day ${i} has temperature ${t}. Any colder day still waiting on the stack may get its answer from this day, so we check the top of the stack first.`, message: `Day ${i}, temperature ${t}.` })
    while (stack.length && temps[stack[stack.length - 1]] < t) {
      const top = stack[stack.length - 1]
      snap({ phase: 'compare', activeLine: 4, t, popped: [], why: `Day ${top} waits on the stack with temperature ${temps[top]}. If today (${t}) is warmer, day ${i} is the first warmer day for ${top}, so ${top} is resolved.`, compare: { left: { label: `Day ${top} temperature`, value: temps[top] }, right: { label: `Day ${i} temperature`, value: t }, op: '<', verdict: `Colder, so day ${i} resolves day ${top}.` }, message: `Is temperature ${t} warmer than day ${top} (${temps[top]})? Yes.` })
      const j = stack.pop()
      popped = [{ name: 'j', value: j }]
      snap({ phase: 'pop', activeLine: 5, t, j, popped, why: `Day ${j} is removed from the stack because day ${i} is its first warmer day. Holding it in j lets the next line use its index.`, message: `Pop day ${j} off the stack into j.` })
      res[j] = i - j
      snap({ phase: 'resolve', activeLine: 6, t, j, popped, why: `Day ${j} waited ${i} - ${j} = ${res[j]} days for a warmer day, which is the gap between its index and day ${i}.`, message: `res[${j}] = ${i} - ${j} = ${res[j]}.` })
    }
    popped = []
    stack.push(i)
    snap({ phase: 'push', activeLine: 7, t, popped: [], why: stack.length ? `The while loop stops here because the top day ${stack[stack.length - 1]} (${temps[stack[stack.length - 1]]}) is not colder than ${t}. Day ${i} still needs a warmer day, so it is pushed.` : `The while loop stops here because the stack is empty. Day ${i} has no colder day waiting, so it is pushed and waits for a warmer day.`, compare: stack.length ? { left: { label: `Top day ${stack[stack.length - 1]}`, value: temps[stack[stack.length - 1]] }, right: { label: `Day ${i}`, value: t }, op: '>=', verdict: 'Not colder, so the loop stops here.' } : null, message: `Push day ${i} onto the stack.` })
  }
  i = n - 1
  snap({ phase: 'done', activeLine: 8, t: null, popped: [], why: 'Every day has been pushed, so the outer loop stops. Days still on the stack never saw a warmer day and keep their 0.', message: `Return [${res.join(', ')}].` })
  return { input: temps, result: [...res], frames }
}

export const code = [
  'FUNCTION dailyTemperatures(temps)',
  '  res ← zeros of length n; stack ← empty list of indices',
  '  FOR each day i with temperature t',
  '    WHILE stack is not empty AND temps[top of stack] < t',
  '      j ← pop stack',
  '      res[j] ← i - j',
  '    push i onto stack',
  '  RETURN res',
]

export const python = `def daily_temperatures(temps):
    res = [0] * len(temps)
    stack = []
    for i, t in enumerate(temps):
        while stack and temps[stack[-1]] < t:
            j = stack.pop()
            res[j] = i - j
        stack.append(i)
    return res`

// Pseudocode line -> Python line, so Python highlights follow the same operation.
export const pythonLineMap = { 1: 1, 2: 2, 3: 4, 4: 5, 5: 6, 6: 7, 7: 8, 8: 9 }
