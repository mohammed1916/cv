export function parseInput(text) {
  const expr = JSON.parse(text)
  if (typeof expr !== 'string' || expr.length < 1 || expr.length > 40 || !/^[0-9+\-*/()]+$/.test(expr)) {
    throw new Error('Enter an expression of digits, + - * / and parentheses, up to 40 characters (no spaces).')
  }
  return expr
}

const tokenize = expr => expr.match(/\d+|[-+*/()]/g) ?? []

export function buildTrace(expr) {
  const tokens = tokenize(expr)
  let pos = 0
  let depth = 0
  const frames = [{ phase: 'start', activeLine: L('tokens = numbers'), pythonLine: 4, a: null, op: null, b: null, value: null, pos: 0, depth: 0, tokens, why: 'We read tokens left to right and repeat: combine pending values with each operator until the expression ends. The term level runs before the expression level, so * and / bind tighter than + and -. Nothing has been combined yet.', message: 'Read the expression left to right. * and / are applied before + and -.' }]
  const apply = (a, op, b) => {
    let value, activeLine, pythonLine
    if (op === '+') { value = a + b; activeLine = L('if op is + then'); pythonLine = 14 }
    else if (op === '-') { value = a - b; activeLine = L('otherwise value = value minus'); pythonLine = 16 }
    else if (op === '*') { value = a * b; activeLine = L('if op is * then'); pythonLine = 26 }
    else {
      if (b === 0) throw new Error('Division by zero.')
      value = Math.trunc(a / b)
      activeLine = L('otherwise value = value divided')
      pythonLine = 28
    }
    const lowLevel = op === '+' || op === '-'
    frames.push({ phase: 'apply', activeLine, pythonLine, a, op, b, value, pos, depth, tokens, why: lowLevel ? `The expression level sees ${op}, the lowest precedence, so ${a} and ${b} are both finished terms. Depth ${depth}.` : `The term level sees ${op}, which binds tighter than + and -, so ${a} and ${b} combine before any addition here. Depth ${depth}.${op === '/' ? ` Division truncates toward zero, giving ${value}.` : ''}`, message: `${a} ${op} ${b} = ${value}.` })
    return value
  }
  const expression = () => {
    let value = term()
    while (tokens[pos] === '+' || tokens[pos] === '-') {
      const op = tokens[pos++]
      value = apply(value, op, term())
    }
    return value
  }
  const term = () => {
    let value = factor()
    while (tokens[pos] === '*' || tokens[pos] === '/') {
      const op = tokens[pos++]
      value = apply(value, op, factor())
    }
    return value
  }
  const factor = () => {
    if (tokens[pos] === '(') {
      pos++
      depth++
      const value = expression()
      if (tokens[pos] !== ')') throw new Error('Missing closing parenthesis.')
      pos++
      depth--
      return value
    }
    const token = tokens[pos++]
    if (token === undefined || !/^\d+$/.test(token)) throw new Error('Expected a number.')
    return Number(token)
  }
  const result = expression()
  if (pos !== tokens.length) throw new Error('Unexpected token.')
  frames.push({ phase: 'done', activeLine: L('return expression()'), pythonLine: 39, a: null, op: null, b: null, value: result, pos, depth: 0, tokens, why: `The loop stops here because every token has been read, so the top-level expression returns ${result}.`, message: `The expression evaluates to ${result}.` })
  return { input: expr, result, frames }
}

export const code = `function calculate(s):
  tokens = numbers and operators found in s, in order
  pos = 0
  define expression():
    value = term()
    while the next token is + or -:
      op = that token; move past it
      right = term()
      if op is + then value = value plus right
      otherwise value = value minus right
    return value
  define term():
    value = factor()
    while the next token is * or /:
      op = that token; move past it
      right = factor()
      if op is * then value = value times right
      otherwise value = value divided by right, truncated toward zero
    return value
  define factor():
    if the next token is "(" then
      move past it, value = expression(), then move past ")"
      return value
    move past the number, return it as an integer
  return expression()`.split('\n').map((text, index) => ({ line: index + 1, text }))
const L = s => code.findIndex(c => c.text.includes(s)) + 1

export const python = `import re

def calculate(s):
    tokens = re.findall(r'\\d+|[-+*/()]', s)
    pos = 0
    def expression():
        nonlocal pos
        value = term()
        while pos < len(tokens) and tokens[pos] in ('+', '-'):
            op = tokens[pos]
            pos += 1
            right = term()
            if op == '+':
                value = value + right
            else:
                value = value - right
        return value
    def term():
        nonlocal pos
        value = factor()
        while pos < len(tokens) and tokens[pos] in ('*', '/'):
            op = tokens[pos]
            pos += 1
            right = factor()
            if op == '*':
                value = value * right
            else:
                value = int(value / right)
        return value
    def factor():
        nonlocal pos
        if tokens[pos] == '(':
            pos += 1
            value = expression()
            pos += 1
            return value
        pos += 1
        return int(tokens[pos - 1])
    return expression()`
