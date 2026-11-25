// Flatten a nested list with an explicit stack. hasNext() expands lists until an integer
// is on top; next() pops that integer. The stack holds the list items in reverse, so the
// next element to read is always on top.

export const phases = [
  { id: 'init', label: 'Start', description: 'Push the top-level list onto the stack in reverse, so the first item is on top.' },
  { id: 'loop', label: 'hasNext', description: 'Peek at the top. An integer on top means hasNext() returns True.' },
  { id: 'expand', label: 'Expand list', description: 'A list on top is popped and its items are pushed back in reverse.' },
  { id: 'done', label: 'Exhausted', description: 'The stack is empty, so hasNext() returns False.' },
  { id: 'update', label: 'next()', description: 'Pop the integer on top and return it to the consumer.' },
]

// Input is a JSON array of integers and nested arrays, such as [[1,1],2,[1,1]].
// Official constraints (verified against local-reference/leetcode/raw/flatten-nested-list-iterator.json):
// 1 <= length <= 500 and every integer is in [-10^6, 10^6].
// VISUAL LIMIT: the step-by-step view accepts at most 60 nodes (integers plus lists) in total.
export const VISUAL_NODE_LIMIT = 60

function checkNested(value, counter) {
  if (!Array.isArray(value)) throw new Error('Every element must be an integer or an array.')
  for (const item of value) {
    counter.nodes += 1
    if (Number.isInteger(item)) {
      if (item < -1000000 || item > 1000000) throw new Error('Integers must be in the range [-10^6, 10^6].')
    } else if (Array.isArray(item)) {
      checkNested(item, counter)
    } else {
      throw new Error('Every element must be an integer or an array.')
    }
  }
}

export function parseInput(text) {
  let value
  try {
    value = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Input must be a JSON array such as [[1,1],2,[1,1]].')
  }
  if (!Array.isArray(value)) throw new Error('Input must be a JSON array.')
  if (value.length < 1 || value.length > 500) throw new Error('The top-level list must have between 1 and 500 elements.')
  const counter = { nodes: value.length }
  checkNested(value, counter)
  if (counter.nodes > VISUAL_NODE_LIMIT) {
    throw new Error(`Visual limit: the step-by-step view accepts at most ${VISUAL_NODE_LIMIT} nodes in total.`)
  }
  return value
}

export function buildTrace(nestedList) {
  const frames = []
  let uid = 0
  const makeItem = value => ({
    id: uid++,
    value,
    display: Array.isArray(value) ? JSON.stringify(value) : String(value),
    isInteger: Number.isInteger(value),
  })
  const stack = nestedList.slice().reverse().map(makeItem) // bottom ... top
  const output = []

  const snap = fields => frames.push({
    stack: stack.map(({ id, display, isInteger }) => ({ id, display, isInteger })),
    output: [...output],
    emitted: null,
    hasNextResult: null,
    topId: stack.length ? stack[stack.length - 1].id : null,
    ...fields,
  })

  snap({
    phase: 'init', activeLine: 3,
    message: nestedList.length ? 'Push the list in reverse, so the first element sits on top.' : 'Empty input list.',
  })

  for (;;) {
    let found = false
    while (stack.length > 0) {
      const top = stack[stack.length - 1]
      snap({ phase: 'loop', activeLine: 7, topId: top.id, message: `hasNext(): peek at the top -> ${top.display}.` })
      if (top.isInteger) {
        snap({ phase: 'loop', activeLine: 9, topId: top.id, hasNextResult: true, message: `Top ${top.display} is an integer, so hasNext() returns True.` })
        found = true
        break
      }
      stack.pop()
      stack.push(...top.value.slice().reverse().map(makeItem))
      snap({
        phase: 'expand', activeLine: 12,
        message: top.value.length
          ? `Top ${top.display} is a list: pop it and push its ${top.value.length} item(s) back in reverse.`
          : `Top ${top.display} is an empty list: pop it and push nothing.`,
      })
    }

    if (!found) {
      snap({ phase: 'done', activeLine: 13, hasNextResult: false, message: 'Stack is empty, so hasNext() returns False. Iteration ends.' })
      break
    }

    const item = stack.pop()
    output.push(item.value)
    snap({
      phase: 'update', activeLine: 16, emitted: item.value,
      message: `next(): pop ${item.value} and return it. Output now holds ${output.length} value(s).`,
    })
  }

  return { input: nestedList, result: [...output], frames }
}

// One pseudocode line per Python line (blank lines included), so frame line numbers match.
export const code = [
  'CLASS NestedIterator',
  '  FUNCTION init(nestedList)',
  '    stack ← nestedList in reverse order',
  '',
  '  FUNCTION hasNext()',
  '    WHILE stack is not empty',
  '      top ← the last element of stack',
  '      IF top is an integer THEN',
  '        RETURN True',
  '      pop top from stack',
  '      FOR EACH item of top in reverse',
  '        push item onto stack',
  '    RETURN False',
  '',
  '  FUNCTION next()',
  '    RETURN pop the top of stack',
]

export const python = `class NestedIterator:
    def __init__(self, nestedList):
        self.stack = list(reversed(nestedList))

    def hasNext(self):
        while self.stack:
            top = self.stack[-1]
            if isinstance(top, int):
                return True
            self.stack.pop()
            for item in reversed(top):
                self.stack.append(item)
        return False

    def next(self):
        return self.stack.pop()`

// Pseudocode line -> Python line. Both views list the same 16 lines in the same order.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8, 9: 9, 10: 10, 11: 11, 12: 12, 13: 13, 14: 14, 15: 15, 16: 16 }
