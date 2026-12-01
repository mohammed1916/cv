// Recursive-descent walkthrough. The sample expression is invented for this visualization.
export const code = `function braceExpansionII(expression) {
  let pos = 0
  const concat = (left, right) => {
    const out = new Set()
    for (const a of left) for (const b of right) out.add(a + b)
    return out
  }
  const parseExpr = () => {
    let union = new Set()
    let product = new Set([''])
    while (pos < expression.length && expression[pos] !== '}') {
      if (expression[pos] === ',') {
        union = new Set([...union, ...product])
        product = new Set([''])
        pos++
      } else if (expression[pos] === '{') {
        pos++
        const inner = parseExpr()
        pos++
        product = concat(product, inner)
      } else {
        const begin = pos
        while (pos < expression.length && /[a-z]/.test(expression[pos])) pos++
        product = concat(product, new Set([expression.slice(begin, pos)]))
      }
    }
    return new Set([...union, ...product])
  }
  return [...parseExpr()].sort()
}`.split('\n').map((text, index) => ({ line: index + 1, text }))
const CODE_LINES = code.map(line => line.text)

export const python = `def brace_expansion_ii(expression):
    pos = 0
    def parse_expr():
        nonlocal pos
        union, product = set(), {""}
        while pos < len(expression) and expression[pos] != "}":
            if expression[pos] == ",":
                union |= product
                product = {""}
                pos += 1
            elif expression[pos] == "{":
                pos += 1
                inner = parse_expr()
                pos += 1
                product = {a + b for a in product for b in inner}
            else:
                start = pos
                while pos < len(expression) and expression[pos].isalpha():
                    pos += 1
                word = expression[start:pos]
                product = {a + word for a in product}
        return union | product
    return sorted(parse_expr())`

const PY = python.split('\n')

function lineOf(lines, key) {
  const index = lines.findIndex(line => line.includes(key))
  if (index < 0) throw new Error(`Missing line: ${key}`)
  return index + 1
}

// Each step names the pseudocode line and the Python line it highlights.
const STEP = {
  start: ['let union = new Set()', 'union, product = set()'],
  letters: ['const begin = pos', 'start = pos'],
  group: ['product = concat(product, inner)', 'product = {a + b'],
  comma: ['union = new Set([...union, ...product])', 'union |= product'],
  return: ['return new Set([...union, ...product])', 'return union | product'],
  done: ['return [...parseExpr()].sort()', 'return sorted(parse_expr())'],
}

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = Object.fromEntries(Object.values(STEP).map(([pseudo, py]) => [
  lineOf(CODE_LINES, pseudo),
  lineOf(PY, py),
]))

const frame = (step, message, snapshot, explain = {}) => ({
  phase: step,
  activeLine: lineOf(CODE_LINES, STEP[step][0]),
  pythonLine: lineOf(PY, STEP[step][1]),
  message,
  snapshot,
  ...explain,
})

export const phases = [
  { id: 'start', label: 'Enter group', description: 'Start a call with an empty union and the empty-word prefix.' },
  { id: 'letters', label: 'Letters', description: 'Append a run of letters to every prefix in the product.' },
  { id: 'group', label: 'Nested group', description: 'Combine the prefixes with every word from the nested group.' },
  { id: 'comma', label: 'Alternative', description: 'Finish one comma-separated alternative and merge it into the union.' },
  { id: 'return', label: 'Return', description: 'Return this call’s words to the parent group.' },
  { id: 'done', label: 'Result', description: 'Return the distinct words in sorted order.' },
]

export const inputLabel = 'JSON string with a brace expression, e.g. "{x,y}z{w,{p,q}}"'
export const complexity = 'Time depends on the number of distinct words produced. The visualizer accepts up to 20 characters and 64 result words.'
export const examples = [
  { label: 'Sample', input: '"{x,y}z{w,{p,q}}"' },
  { label: 'Repeated words', input: '"{m,mn}o"' },
  { label: 'Simple alternatives', input: '"ab,{c,d}"' },
  { label: 'Single letter', input: '"a"' },
  { label: 'Repeated alternatives collapse', input: '"{a,a}{b,b}"' },
  { label: 'Twenty characters, 16 words', input: '"{a,b}{c,d}{e,f}{g,h}"' },
  { label: 'Long run: nested and plain mix', input: '"{p,q{r,s}}t,{u,v}"' },
]

const LETTER = /[a-z]/

// Grammar: expr := term (',' term)* ; term := (letters | '{' expr '}')+ ; every term must be nonempty.
function checkGrammar(text) {
  let pos = 0
  const expr = () => {
    term()
    while (text[pos] === ',') { pos += 1; term() }
  }
  const term = () => {
    let count = 0
    while (pos < text.length) {
      if (LETTER.test(text[pos])) {
        while (pos < text.length && LETTER.test(text[pos])) pos += 1
        count += 1
      } else if (text[pos] === '{') {
        pos += 1
        expr()
        if (text[pos] !== '}') throw new Error('Every "{" needs a matching "}".')
        pos += 1
        count += 1
      } else break
    }
    if (count === 0) throw new Error('Alternatives cannot be empty.')
  }
  expr()
  if (pos !== text.length) throw new Error('Use only lowercase letters, commas and balanced braces.')
}

export function parseInput(text) {
  const value = JSON.parse(text)
  if (typeof value !== 'string') throw new Error('Use a JSON string such as "{x,y}z".')
  if (value.length < 1 || value.length > 20) throw new Error('Use 1 to 20 characters.')
  checkGrammar(value)
  return value
}

const concat = (left, right) => {
  const out = new Set()
  for (const a of left) for (const b of right) out.add(a + b)
  return out
}

const sorted = set => [...set].sort()

// Each frame is a complete snapshot: every call node is copied when the frame is recorded.
// Letter and group frames also carry the Cartesian operands (leftSet x rightSet -> resultSet).
export function buildTrace(expression) {
  const s = expression
  const frames = []
  const calls = []
  let pos = 0

  const snapshotCalls = () => calls.map(call => ({
    ...call,
    children: [...call.children],
    union: [...call.union],
    product: [...call.product],
    returnValue: call.returnValue ? [...call.returnValue] : null,
  }))

  function parseExpr(parentId, depth) {
    const id = calls.length
    const call = { id, parentId, depth, start: pos, status: 'waiting', union: [], product: [], children: [], returnValue: null }
    calls.push(call)
    if (parentId !== null) calls[parentId].children.push(id)
    let union = new Set()
    let product = new Set([''])

    const record = (step, message, extra = {}, explain = {}) => {
      call.union = sorted(union)
      call.product = sorted(product)
      frames.push(frame(step, message, {
        activeCallId: id,
        depth,
        pos,
        calls: snapshotCalls(),
        union: sorted(union),
        product: sorted(product),
        ...extra,
      }, explain))
    }

    // The loop repeats over the characters of this group until a closing brace or the end of the text.
    record('start', `Enter a group at depth ${depth}: union is empty, product holds the empty prefix.`, {}, {
      why: `We read the text left to right and repeat one step per character until we reach a "}" or the end. This call starts at position ${call.start} with an empty union and the empty prefix "" as its product.`,
    })
    while (pos < s.length && s[pos] !== '}') {
      if (s[pos] === ',') {
        union = new Set([...union, ...product])
        product = new Set([''])
        pos += 1
        record('comma', 'A comma ends this alternative; its words join the union.', {}, {
          why: `A comma at position ${pos - 1} separates alternatives, so the words built so far (${sorted(union).length} in the union) are kept, and the product restarts from the empty prefix.`,
        })
      } else if (s[pos] === '{') {
        pos += 1
        const inner = parseExpr(id, depth + 1)
        pos += 1
        const leftSet = sorted(product)
        product = concat(product, inner)
        record('group', `Combine the prefixes with the ${inner.size} word${inner.size === 1 ? '' : 's'} from the nested group.`, {
          leftSet, rightSet: sorted(inner), resultSet: sorted(product),
        }, {
          why: `The nested group returned ${inner.size} word${inner.size === 1 ? '' : 's'}. Each current prefix is joined with each of them, so ${leftSet.length} prefix${leftSet.length === 1 ? '' : 'es'} become ${product.size} word${product.size === 1 ? '' : 's'}.`,
        })
      } else {
        const begin = pos
        while (pos < s.length && LETTER.test(s[pos])) pos += 1
        const word = s.slice(begin, pos)
        const leftSet = sorted(product)
        product = concat(product, new Set([word]))
        record('letters', `Append "${word}" to every prefix.`, { leftSet, rightSet: [word], resultSet: sorted(product), word }, {
          why: `The run of letters "${word}" has no braces or commas around it, so it is appended to every prefix. ${leftSet.length} prefix${leftSet.length === 1 ? '' : 'es'} become ${product.size} word${product.size === 1 ? '' : 's'}.`,
        })
      }
    }
    const returned = new Set([...union, ...product])
    call.status = 'returned'
    call.returnValue = sorted(returned)
    record('return', `Return ${returned.size} word${returned.size === 1 ? '' : 's'} from parse(${call.start}) to its parent.`, {}, {
      why: `The loop stops here because ${pos < s.length && s[pos] === '}' ? `position ${pos} holds the "}" that closes this group` : 'the text has ended'}. The union and the last product together are this group's ${returned.size} word${returned.size === 1 ? '' : 's'}, which go back to the parent group.`,
    })
    return returned
  }

  const words = parseExpr(null, 0)
  const result = sorted(words)
  frames.push(frame('done', `Return the ${result.length} distinct word${result.length === 1 ? '' : 's'} in sorted order.`, {
    activeCallId: null, depth: 0, pos, calls: snapshotCalls(), union: [], product: result, result,
  }, {
    why: `The loop stops here because the top-level call has read every character. Its ${result.length} distinct word${result.length === 1 ? '' : 's'} are listed in sorted order as the answer.`,
  }))
  return { input: expression, result, frames }
}
