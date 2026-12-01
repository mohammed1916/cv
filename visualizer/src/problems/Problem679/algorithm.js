export function parseInput(text) {
  const cards = JSON.parse(text)
  if (!Array.isArray(cards) || cards.length !== 4 || cards.some(v => !Number.isInteger(v) || v < 1 || v > 9)) throw new Error('Enter four JSON integers from 1 to 9.')
  return cards
}

const EPS = 1e-6

// Any expression over four numbers combines two of them first. So repeatedly pick a pair, apply each operator
// (both orders for − and ÷), and recurse on the shorter list. Reaching one value close to 24 succeeds.
export function buildTrace(cards) {
  const frames = [{ phase: 'start', pool: [...cards], combine: null, depth: 0, found: false, activeLine: L('const solve = nums'), pythonLine: P('for i in range'), why: `We do this step for each pair of numbers and repeat until one number is left. The four cards are the starting pool, and each combination reduces the pool by one.`, message: `Start with ${cards.join(', ')}. Combine any two numbers, then repeat.` }]
  let found = false
  const solve = (pool, depth, path) => {
    if (pool.length === 1) {
      const ok = Math.abs(pool[0] - 24) < EPS
      frames.push({ phase: 'check', pool: [...pool], combine: path.join(' → ') || null, depth, found: ok, activeLine: L('return Math.abs'), pythonLine: P('return abs'), why: `The loop stops here because only one number is left, ${pool[0].toFixed(3)}. ${ok ? 'It is 24, so this sequence succeeds and the search stops.' : 'It is not 24, so this branch is abandoned and the search backtracks to try another pair.'}`, compare: { left: { label: 'Result', value: round(pool[0]) }, right: { label: 'Target', value: 24 }, op: ok ? '=' : '≠', verdict: ok ? 'Success.' : 'Backtrack to the previous choice.' }, message: `One number left: ${pool[0].toFixed(3)}, ${ok ? 'which is 24.' : 'not 24.'}` })
      return ok
    }
    for (let i = 0; i < pool.length; i++) {
      for (let j = 0; j < pool.length; j++) {
        if (i === j) continue
        const a = pool[i], b = pool[j]
        const rest = pool.filter((_, k) => k !== i && k !== j)
        const options = [['+', a + b], ['−', a - b], ['×', a * b]]
        if (Math.abs(b) > EPS) options.push(['÷', a / b])
        for (const [op, value] of options) {
          const step = `${a} ${op} ${b} = ${round(value)}`
          frames.push({ phase: 'combine', pool: [...pool], combine: step, depth, found: false, activeLine: L('for (const value of options)'), pythonLine: P('for value in options'), why: `Pick ${a} and ${b} and apply ${op}. Both leave the pool and ${round(value)} takes their place, so ${pool.length} numbers become ${pool.length - 1}.`, compare: op === '÷' ? { left: { label: 'Divisor', value: round(b) }, right: { label: 'Zero', value: 0 }, op: '≠', verdict: 'Not zero, so the division is allowed.' } : null, message: `Try ${step}: the list becomes ${[...rest, value].map(round).join(', ')}.` })
          if (solve([...rest, value], depth + 1, [...path, step])) return true
        }
      }
    }
    return false
  }
  found = solve([...cards], 0, [])
  frames.push({ phase: 'done', pool: [...cards], combine: null, depth: 0, found, result: found, activeLine: L('return false'), pythonLine: P('return False'), why: `The search stops here because ${found ? 'a sequence of combinations reached 24' : 'every pair and operator was tried without reaching 24'}.`, message: found ? '24 can be reached.' : 'No way combines these numbers to 24.' })
  return { input: cards, result: found, frames }
}

function round(value) {
  return Math.round(value * 1000) / 1000
}

const SOURCE = `function judgePoint24(cards) {
  const EPS = 1e-6
  const solve = nums => {
    if (nums.length === 1) return Math.abs(nums[0] - 24) < EPS
    for (let i = 0; i < nums.length; i++) {
      for (let j = 0; j < nums.length; j++) {
        if (i === j) continue
        const a = nums[i]
        const b = nums[j]
        const rest = nums.filter((_, k) => k !== i && k !== j)
        const options = [a + b, a - b, a * b]
        if (Math.abs(b) > EPS) options.push(a / b)
        for (const value of options) {
          if (solve([...rest, value])) return true
        }
      }
    }
    return false
  }
  return solve(cards)
}`
export const code = SOURCE.split('\n').map((text, index) => ({ line: index + 1, text }))
const L = s => code.findIndex(c => c.text.includes(s)) + 1

export const python = `def judge_point_24(cards):
    EPS = 1e-6

    def solve(nums):
        if len(nums) == 1:
            return abs(nums[0] - 24) < EPS
        for i in range(len(nums)):
            for j in range(len(nums)):
                if i == j:
                    continue
                a, b = nums[i], nums[j]
                rest = [nums[k] for k in range(len(nums)) if k != i and k != j]
                options = [a + b, a - b, a * b]
                if abs(b) > EPS:
                    options.append(a / b)
                for value in options:
                    if solve(rest + [value]):
                        return True
        return False

    return solve(list(cards))`
const P = s => python.split('\n').findIndex(t => t.includes(s)) + 1
