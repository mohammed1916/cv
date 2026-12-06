export const code = `function reachNumber(target) {
  const goal = Math.abs(target)
  let k = 0
  let total = 0
  while (total < goal || (total - goal) % 2 !== 0) {
    k = k + 1
    total = total + k
  }
  return k
}`.split('\n').map((text, index) => ({ line: index + 1, text }))

const L = s => code.findIndex(c => c.text.includes(s)) + 1

export const python = `def reach_number(target):
    target = abs(target)
    k = 0
    total = 0
    while total < target or (total - target) % 2 != 0:
        k += 1
        total += k
    return k`

export function parseInput(text) {
  const t = JSON.parse(text)
  if (!Number.isInteger(t) || t === 0) throw new Error('Enter a single non-zero integer target.')
  if (Math.abs(t) > 20000) throw new Error('Visualization cap: |target| must be at most 20,000.')
  return t
}

export function buildTrace(target) {
  const goal = Math.abs(target)
  const sums = [0]
  const frames = [{ phase: 'start', activeLine: L('const goal = Math.abs'), pythonLine: 2, k: 0, total: 0, goal, message: `Moving left or right is symmetric, so aim for |target| = ${goal}. Step i moves exactly i units.`, why: `We take steps of size 1, 2, 3, ... and repeat until the running sum reaches ${goal} with an even overshoot. Starting now, the sum is 0 and no steps have been taken.` }]
  let k = 0, total = 0
  while (true) {
    const diff = total - goal
    const reached = total >= goal
    const parityOk = diff % 2 === 0
    frames.push({ phase: 'check', activeLine: L('while (total < goal'), pythonLine: 5, k, total, goal, reached, parityOk, sums: [...sums],
      message: !reached ? `Sum ${total} is still below ${goal}; take another step.` : parityOk ? `Sum ${total} reaches ${goal} and the overshoot ${diff} is even, so some step of size ${diff / 2} can be flipped to go backwards.` : `Sum ${total} overshoots by ${diff}, which is odd: flipping a step changes the sum by an even amount, so it cannot be fixed. Keep going.`,
      why: !reached ? `The sum ${total} is below the target ${goal}, so the loop keeps going: taking step ${k + 1} is the only way to grow the sum.` : parityOk ? `The sum ${total} is at least ${goal} and the overshoot ${diff} is even, so the loop stops here: the loop condition is now false.` : `The sum ${total} reached ${goal}, but the overshoot ${diff} is odd, and no sign flip can fix an odd gap. The loop keeps going.`,
      compare: { left: { label: 'Sum', value: total }, right: { label: 'Target', value: goal }, op: reached ? '>=' : '<', verdict: !reached ? 'The sum is still below the target, so the loop continues.' : parityOk ? 'The overshoot is even, so the loop stops.' : 'The overshoot is odd, so the loop continues.' } })
    if (reached && parityOk) break
    k++; total += k; sums.push(total)
    frames.push({ phase: 'step', activeLine: L('total = total + k'), pythonLine: 7, k, total, goal, sums: [...sums], message: `Step ${k}: add ${k}. The running sum is ${total}.`, why: `The sum is still not right, so we take step ${k} and add ${k} to it. The running sum is now ${total}, and the loop returns to the check.` })
  }
  frames.push({ phase: 'done', activeLine: L('return k'), pythonLine: 8, k, total, goal, sums: [...sums], message: `Answer: ${k} moves. Overshoot ${total - goal} is even, so flip the step of size ${(total - goal) / 2 || 'none needed'}.`, why: `The loop stops here because the sum ${total} reaches ${goal} with an even overshoot, so the while condition is false. The answer is ${k} moves.` })
  return { input: target, result: k, frames }
}
