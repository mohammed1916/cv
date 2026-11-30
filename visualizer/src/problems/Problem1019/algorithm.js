// Reading used here: walk the list once and keep a stack of nodes still waiting for a larger value to their right.
// The stack's values stay in decreasing order from bottom to top. A new value pops every waiting node it beats.
// The visualization caps the list at 14 nodes with values up to 99.
export function parseInput(text) {
  const values = JSON.parse(text)
  if (!Array.isArray(values) || values.length < 1 || values.length > 14) throw new Error('Use a JSON array of 1 to 14 numbers.')
  for (const v of values) if (!Number.isInteger(v) || v < 1 || v > 99) throw new Error('Each value is an integer from 1 to 99.')
  return values
}

export function buildTrace(values) {
  const frames = []
  const answer = Array(values.length).fill(0)
  const stack = []
  const base = () => ({ values: values.slice(), answer: answer.slice(), stack: stack.slice() })
  frames.push({ ...base(), phase: 'start', activeLine: L('answer = zeros, one per node'), pythonLine: PY('answer = [0] * len(values)'), index: -1, value: null, popped: null,
    why: 'Each node waits on a stack until a larger value shows up to its right. Nothing is waiting yet.',
    message: `The list has ${values.length} nodes. Every answer starts at zero, which means no larger node was found.` })
  values.forEach((value, i) => {
    frames.push({ ...base(), phase: 'read', activeLine: L('for each node i in order'), pythonLine: PY('for i, value in enumerate(values)'), index: i, value, popped: null,
      why: 'The nodes are read from left to right, so each node meets the nodes after it in order.',
      message: `Read node ${i} with value ${value}.` })
    while (stack.length && values[stack[stack.length - 1]] < value) {
      const top = stack.pop()
      answer[top] = value
      frames.push({ ...base(), phase: 'pop', activeLine: L('while the stack top has a value below'), pythonLine: PY('answer[stack.pop()] = value'), index: i, value, popped: top,
        why: `Node ${top} was waiting, and the new value ${value} is larger than its value ${values[top]}, so ${value} is its next greater value.`,
        compare: { left: { label: `Node ${i} value`, value }, right: { label: `Waiting node ${top} value`, value: values[top] }, op: '>', verdict: `Node ${top} gets ${value} as its answer.` },
        message: `Node ${top} (value ${values[top]}) receives ${value} as its answer.` })
    }
    stack.push(i)
    frames.push({ ...base(), phase: 'push', activeLine: L('push i onto the stack'), pythonLine: PY('stack.append(i)'), index: i, value, popped: null,
      why: stack.length > 1 ? `Node ${i} may still find a larger value later, so it waits on the stack.` : `Node ${i} is the only waiting node, so it waits.`,
      compare: stack.length > 1 ? { left: { label: `Node ${i} value`, value }, right: { label: `Top waiting node ${stack[stack.length - 2]} value`, value: values[stack[stack.length - 2]] }, op: '<=', verdict: 'It does not beat the node below, so both keep waiting.' } : undefined,
      message: `Node ${i} with value ${value} waits on the stack.` })
  })
  frames.push({ ...base(), phase: 'done', activeLine: L('return answer'), pythonLine: PY('return answer'), index: -1, value: null, popped: null,
    why: 'Nodes still on the stack never met a larger value, so they keep zero.',
    message: `Answer: [${answer.join(', ')}]. Nodes still waiting keep 0.` })
  return { input: values, result: answer, frames }
}

export const code = `next greater value for each node in a linked list
  answer = zeros, one per node
  stack = empty list of waiting node positions
  for each node i in order with value v
    while the stack top has a value below v
      answer[pop] = v
    push i onto the stack
  return answer`.split('\n').map((text, index) => ({ line: index + 1, text }))

const L = s => {
  const index = code.findIndex(c => c.text.includes(s))
  if (index < 0) throw new Error(`Missing pseudocode line: ${s}`)
  return index + 1
}

export const python = `def next_greater(values):
    answer = [0] * len(values)
    stack = []
    for i, value in enumerate(values):
        while stack and values[stack[-1]] < value:
            answer[stack.pop()] = value
        stack.append(i)
    return answer
`

const PY = s => {
  const index = python.split('\n').findIndex(line => line.includes(s))
  if (index < 0) throw new Error(`Missing python line: ${s}`)
  return index + 1
}

// Brute-force reference used by the tests: scan to the right for the first larger value.
export function bruteForce(values) {
  return values.map((v, i) => {
    for (let j = i + 1; j < values.length; j += 1) if (values[j] > v) return values[j]
    return 0
  })
}
