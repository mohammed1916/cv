// Greedy formula for the cooldown scheduler. The most frequent task(s) fix a skeleton:
// (maxFreq - 1) blocks of (n + 1) slots, followed by one final slot per most-frequent task.
// Other tasks fill the idle gaps. The answer is max(length, skeleton) because extra tasks
// never need more than the skeleton when they fit, and a full schedule is at least its length.

export const phases = [
  { id: 'init', label: 'Start', description: 'Start with an empty frequency map.' },
  { id: 'counting', label: 'Count tasks', description: 'Add each task letter to the frequency map.' },
  { id: 'max-freq', label: 'Max frequency', description: 'Find the largest count. It sets the number of blocks.' },
  { id: 'max-count', label: 'Tie count', description: 'Count letters that reach the max frequency. They end the final row.' },
  { id: 'formula', label: 'Skeleton size', description: 'Slots = (maxFreq − 1) × (n + 1) + tie count.' },
  { id: 'done', label: 'Complete', description: 'The answer is the larger of the task count and the skeleton size.' },
]

// Input: JSON {"tasks": ["A", ...], "n": integer}. Tasks are uppercase letters, 1 to 10000 of them,
// and 0 <= n <= 100. Official constraints were not verified against a local statement copy (unverified).
export function parseInput(text) {
  let parsed
  try {
    parsed = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Input must be JSON: {"tasks": ["A", ...], "n": number}.')
  }
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error('Input must be a JSON object.')
  const { tasks, n } = parsed
  if (!Array.isArray(tasks) || tasks.length < 1 || tasks.length > 10000) throw new Error('tasks must be an array of 1 to 10000 letters.')
  tasks.forEach((t, i) => { if (typeof t !== 'string' || !/^[A-Z]$/.test(t)) throw new Error(`tasks[${i}] must be one uppercase letter.`) })
  if (!Number.isInteger(n) || n < 0 || n > 100) throw new Error('n must be an integer from 0 to 100.')
  return { tasks: [...tasks], n }
}

// Visual limit note: the workspace shows the skeleton preview only, not the full schedule.
export function buildTrace({ tasks, n }) {
  const frames = []
  const freq = {}
  let current = null
  let maxFreq = 0
  let maxLetters = []
  let maxCount = 0
  const push = fields => frames.push({
    freq: { ...freq },
    current,
    maxFreq,
    maxLetters: [...maxLetters],
    maxCount,
    n,
    slots: null,
    result: null,
    ...fields,
  })

  push({ phase: 'init', index: -1, activeLine: 2, message: `Start with ${tasks.length} tasks and cooldown n = ${n}.`,
    why: `The idea: the most frequent letter forces the gaps, so first we need every letter's count. We have ${tasks.length} tasks to count.` })

  tasks.forEach((task, index) => {
    freq[task] = (freq[task] ?? 0) + 1
    current = task
    push({ phase: 'counting', index, activeLine: 2, message: `Count "${task}": frequency ${freq[task]}.`,
      why: `Task ${index + 1} of ${tasks.length} is "${task}", so its count rises to ${freq[task]}.` })
  })
  current = null

  maxFreq = Math.max(...Object.values(freq))
  push({ phase: 'max-freq', index: -1, activeLine: 3, message: `Largest frequency is ${maxFreq}.`,
    why: `Counting finished. The largest count, ${maxFreq}, decides how many full cooldown blocks we need.` })

  maxLetters = Object.keys(freq).filter(k => freq[k] === maxFreq).sort()
  maxCount = maxLetters.length
  push({ phase: 'max-count', index: -1, activeLine: 4, message: `${maxCount} task${maxCount === 1 ? '' : 's'} reach frequency ${maxFreq}: ${maxLetters.join(', ')}.`,
    why: `Each letter whose count equals ${maxFreq} needs its own slot in the final row. ${maxCount} letter${maxCount === 1 ? ' reaches' : 's reach'} that count.` })

  const slots = (maxFreq - 1) * (n + 1) + maxCount
  push({ phase: 'formula', index: -1, activeLine: 5, slots, message: `Skeleton: (${maxFreq} − 1) × (${n} + 1) + ${maxCount} = ${slots} slots.`,
    why: `Between the first ${maxFreq - 1} copies of the top letter we reserve ${n + 1} slots per block (the cooldown plus one), then add the ${maxCount} final slot${maxCount === 1 ? '' : 's'}.` })

  const result = Math.max(tasks.length, slots)
  push({ phase: 'done', index: -1, activeLine: 6, slots, result, message: `Answer: max(${tasks.length}, ${slots}) = ${result}.`,
    compare: { left: { label: 'tasks', value: tasks.length }, right: { label: 'skeleton', value: slots }, op: tasks.length >= slots ? '>=' : '<',
      verdict: tasks.length >= slots ? 'The tasks already fill the skeleton, so no idle time is needed.' : 'The skeleton is larger, so idle slots are needed.' },
    why: `The loop has no more tasks to count, so it stops here. The answer is the larger of the two lengths: ${result}.` })
  return { input: { tasks: [...tasks], n }, result, frames }
}

export const code = [
  'FUNCTION leastInterval(tasks, n)',
  '  freq ← count of each task letter',
  '  maxFreq ← largest value in freq',
  '  maxCount ← number of letters whose count equals maxFreq',
  '  slots ← (maxFreq − 1) × (n + 1) + maxCount',
  '  RETURN max(length(tasks), slots)',
]

export const python = `from collections import Counter

def least_interval(tasks, n):
    freq = Counter(tasks)
    max_freq = max(freq.values())
    max_count = sum(1 for f in freq.values() if f == max_freq)
    slots = (max_freq - 1) * (n + 1) + max_count
    return max(len(tasks), slots)`

// Pseudocode line -> Python line for each line a frame highlights.
export const pythonLineMap = { 1: 3, 2: 4, 3: 5, 4: 6, 5: 7, 6: 8 }
