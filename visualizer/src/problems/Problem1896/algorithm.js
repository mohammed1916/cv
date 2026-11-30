// Price every group of the expression: the fewest edits that make it 0, and the fewest that make it 1.
// Two groups combine from their two prices, so one pass over the expression gives the answer.

const apply = (op, x, y) => (op === '&' ? x & y : x | y)
const otherOp = op => (op === '&' ? '|' : '&')
const evalFlat = s => {
  let v = Number(s[0])
  for (let i = 1; i < s.length; i += 2) v = apply(s[i], v, Number(s[i + 1]))
  return v
}

// Visual limit: the trace keeps every step readable up to this many characters.
export const MAX_LENGTH = 15

export const phases = [
  { id: 'leaf', label: 'Digits', description: 'Each digit costs nothing to keep and one edit to flip.' },
  { id: 'combine', label: 'Combine', description: 'Price the operator both ways: keep it, or swap it for one edit.' },
  { id: 'answer', label: 'Answer', description: 'Flip the final value to its opposite.' },
]

export const code = [
  'FUNCTION minCostToFlip(expression)',
  '  root ← parse the expression: parentheses first, then operators left to right',
  '  FUNCTION price(node)',
  '    IF node is a digit THEN RETURN [cost to make 0, cost to make 1]',
  '    left ← price(node.left); right ← price(node.right)',
  '    FOR target IN {0, 1}: cost ← the cheaper of keeping the operator or swapping it for one edit',
  '  RETURN price(root) at the opposite of the root value',
].map((text, index) => ({ line: index + 1, text }))

export const python = `def min_cost_to_flip(expression):
    pos = 0
    def apply(op, x, y):
        return x & y if op == '&' else x | y
    def term():
        nonlocal pos
        if expression[pos] == '(':
            pos += 1
            node = expr()
            pos += 1
            return node
        value = int(expression[pos])
        pos += 1
        return (value, [0, 1] if value == 0 else [1, 0])
    def combine(op, a, b):
        value = apply(op, a[0], b[0])
        cost = []
        for target in (0, 1):
            keep = min(a[1][x] + b[1][y] for x in (0, 1) for y in (0, 1) if apply(op, x, y) == target)
            other = '|' if op == '&' else '&'
            flip = 1 + min(a[1][x] + b[1][y] for x in (0, 1) for y in (0, 1) if apply(other, x, y) == target)
            cost.append(min(keep, flip))
        return (value, cost)
    def expr():
        nonlocal pos
        node = term()
        while pos < len(expression) and expression[pos] in '&|':
            op = expression[pos]
            pos += 1
            node = combine(op, node, term())
        return node
    root = expr()
    return root[1][1 - root[0]]`

const pyLines = python.split('\n')
const pyLine = needle => pyLines.findIndex(line => line.includes(needle)) + 1
const PY = { leaf: pyLine('return (value, [0, 1]'), combine: pyLine('for target in (0, 1)'), answer: pyLine('return root[1]') }

export function parseInput(text) {
  let input
  try {
    input = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Enter JSON like {"expression": "1|0&1"}.')
  }
  const expression = input?.expression
  if (typeof expression !== 'string' || expression.length < 1) throw new Error('expression must be a non-empty string.')
  if (expression.length > MAX_LENGTH) throw new Error(`Visual limit: at most ${MAX_LENGTH} characters.`)
  if (!/^[01&|()]+$/.test(expression)) throw new Error('Use only 0, 1, &, |, ( and ).')
  return { expression }
}

// Builds the trace. Each combine step prices the new group from its two parts, in the same order the expression is read.
export function buildTrace({ expression }) {
  let pos = 0
  const frames = []
  const nodes = []
  const fail = message => { throw new Error(message) }
  const snapshot = fields => frames.push({ ...fields, nodes: nodes.map(n => ({ ...n, cost: [...n.cost] })) })
  const minOver = (op, target, a, b) => {
    let best = Infinity
    for (const x of [0, 1]) for (const y of [0, 1]) {
      if (apply(op, x, y) === target) best = Math.min(best, a.cost[x] + b.cost[y])
    }
    return best
  }

  const term = () => {
    if (expression[pos] === '(') {
      const open = pos
      pos += 1
      const inner = expr()
      if (expression[pos] !== ')') fail('A parenthesis is not closed.')
      pos += 1
      return { ...inner, start: open, end: pos }
    }
    if (expression[pos] !== '0' && expression[pos] !== '1') fail(`Expected a digit at position ${pos + 1}.`)
    const start = pos
    const value = Number(expression[pos])
    pos += 1
    const cost = value === 0 ? [0, 1] : [1, 0]
    const node = { label: String(value), value, cost, start, end: pos }
    nodes.push({ label: node.label, value, cost })
    snapshot({
      phase: 'leaf', activeLine: 4, pythonLine: PY.leaf, span: [start, pos],
      message: `Digit ${value}: making ${value} costs 0 and making ${1 - value} costs 1.`,
      why: 'A digit already has its own value for free, so only the other value needs an edit.',
      compare: { left: { label: 'Digit', value }, right: { label: 'Zero', value: 0 }, op: '=', verdict: value === 0 ? 'It is zero, so zero is free.' : 'It is one, so one is free.' },
    })
    return node
  }

  const combine = (op, a, b, start, end) => {
    const value = apply(op, a.value, b.value)
    const target = 1 - value
    const keep = minOver(op, target, a, b)
    const swap = 1 + minOver(otherOp(op), target, a, b)
    const cost = [0, 1].map(t => Math.min(minOver(op, t, a, b), 1 + minOver(otherOp(op), t, a, b)))
    const label = expression.slice(start, end)
    nodes.push({ label, value, cost })
    snapshot({
      phase: 'combine', activeLine: 6, pythonLine: PY.combine, span: [start, end],
      message: `${label} evaluates to ${value}. Keeping ${op} costs ${keep} to reach ${target}; swapping it costs ${swap}.`,
      why: 'The goal is the opposite of this group value, so we compare keeping the operator against swapping it.',
      compare: { left: { label: `Keep ${op}`, value: keep }, right: { label: 'Swap for one edit', value: swap }, op: keep <= swap ? '<=' : '>', verdict: keep <= swap ? 'Keeping is no dearer, so we keep it.' : 'Swapping is cheaper, so we swap it.' },
    })
    return { label, value, cost, start, end }
  }

  const expr = () => {
    let node = term()
    while (pos < expression.length && (expression[pos] === '&' || expression[pos] === '|')) {
      const op = expression[pos]
      pos += 1
      const right = term()
      node = combine(op, node, right, node.start, pos)
    }
    return node
  }

  const root = expr()
  if (pos !== expression.length) fail('Unexpected text after the expression. Check parentheses.')
  const goal = 1 - root.value
  const answer = root.cost[goal]
  snapshot({
    phase: 'answer', activeLine: 7, pythonLine: PY.answer, span: [0, expression.length],
    message: `The expression evaluates to ${root.value}. Reaching ${goal} costs ${answer} edits.`,
    why: 'The question asks for the opposite of the final value, so that price is the answer.',
    compare: { left: { label: 'Final value', value: root.value }, right: { label: 'Goal', value: goal }, op: '≠', verdict: 'The goal is the opposite, so we read that price.' },
  })
  return { input: { expression }, result: answer, frames }
}

export function minCostToChangeFinalValue(text) {
  return buildTrace({ expression: text }).result
}

// Reference evaluator for the same rule: parentheses first, then left to right. Used by the tests.
export function evaluate(text) {
  let s = text
  while (s.includes('(')) s = s.replace(/\(([01&|]+)\)/, (_, inner) => String(evalFlat(inner)))
  return evalFlat(s)
}
