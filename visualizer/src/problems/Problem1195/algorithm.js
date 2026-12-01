export function parseInput(text) {
  const input = JSON.parse(text)
  if (!input || !Number.isInteger(input.n) || input.n < 1 || input.n > 30) throw new Error('Use an object with n, an integer from 1 to 30.')
  return input
}

const WORKER = { fizzbuzz: 'fizzbuzz worker', fizz: 'fizz worker', buzz: 'buzz worker', number: 'number worker' }

export function buildTrace({ n }) {
  const printed = []
  const frames = [{ phase: 'start', pythonLine: PL('out = []'), activeLine: L('const out = []'), state: [], why: `Idea: we step through 1 to ${n} and print each number with the first matching rule: 15 first, then 3, then 5, else the number. We repeat that until ${n} is printed. Nothing is printed yet, so the list is empty.`, message: `Print 1 through ${n} across four workers.` }]
  for (let i = 1; i <= n; i++) {
    let kind
    let line
    let ln
    if (i % 15 === 0) { kind = 'fizzbuzz'; line = PL('out.append("fizzbuzz")'); ln = L('fizzbuzz') }
    else if (i % 3 === 0) { kind = 'fizz'; line = PL('out.append("fizz")'); ln = L("push('fizz')") }
    else if (i % 5 === 0) { kind = 'buzz'; line = PL('out.append("buzz")'); ln = L("push('buzz')") }
    else { kind = 'number'; line = PL('out.append(str(i))'); ln = L('String(i)') }
    const word = kind === 'number' ? String(i) : kind
    printed.push(word)
    const test = kind === 'fizzbuzz' ? 15 : kind === 'fizz' ? 3 : kind === 'buzz' ? 5 : 15
    const why = kind === 'number'
      ? `${i} is not divisible by 15, 3 or 5, so the number worker prints ${i} itself.`
      : `${i} is divisible by ${test}, so the ${WORKER[kind]} takes this turn and prints "${word}". The earlier 15 rule already ruled out the others.`
    const compare = { left: { label: `${i} mod ${test}`, value: i % test }, right: { label: 'Zero', value: 0 }, op: kind === 'number' ? '!==' : '===', verdict: kind === 'number' ? 'Not zero, so this is a plain number.' : `Zero, so a ${kind} worker owns ${i}.` }
    frames.push({ phase: kind, pythonLine: line, activeLine: ln, state: [...printed], why, compare, message: `${WORKER[kind]} prints ${word} for ${i}.` })
  }
  frames.push({ phase: 'done', pythonLine: PL('return out'), activeLine: L('return out'), state: [...printed], why: `The loop stops here because i has passed ${n}, the last value. All ${n} outputs are printed in order.`, compare: null, message: 'Every number has been printed in order.' })
  return { input: { n }, result: printed, frames }
}

export const code = [
  'function fizzBuzz(n) {',
  '  const out = []',
  '  for (let i = 1; i <= n; i++) {',
  '    if (i % 15 === 0) out.push(\'fizzbuzz\')',
  '    else if (i % 3 === 0) out.push(\'fizz\')',
  '    else if (i % 5 === 0) out.push(\'buzz\')',
  '    else out.push(String(i))',
  '  }',
  '  return out',
  '}',
].map((text, index) => ({ line: index + 1, text }))
const L = s => code.findIndex(c => c.text.includes(s)) + 1

export const python = `def fizz_buzz(n):
    out = []
    for i in range(1, n + 1):
        if i % 15 == 0:
            out.append("fizzbuzz")
        elif i % 3 == 0:
            out.append("fizz")
        elif i % 5 == 0:
            out.append("buzz")
        else:
            out.append(str(i))
    return out
`
const PL = s => python.split('\n').findIndex(l => l.includes(s)) + 1
