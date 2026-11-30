// Split the expression at each operator. The left and right parts are solved on their own, then every
// pair of their results is combined with the operator. Each range of numbers is solved once and memoised.

export const phases = [
  { id: 'enter', label: 'Solve a range', description: 'Solve the numbers from index i to j, which covers a sub-expression of the input.' },
  { id: 'leaf', label: 'Single number', description: 'A range with one number has exactly one value, the number itself.' },
  { id: 'memo_hit', label: 'Reuse memo', description: 'This range was already solved, so its stored list of values is returned.' },
  { id: 'split', label: 'Choose split operator', description: 'Put the parentheses so that this operator is the last one evaluated.' },
  { id: 'combine', label: 'Combine pairs', description: 'Apply the operator to every left value and every right value. Equal values from different splits are all kept.' },
  { id: 'store', label: 'Memoise range', description: 'Store every value for this range so the same sub-expression is not solved twice.' },
  { id: 'done', label: 'Complete', description: 'Return every value for the whole expression.' },
]

// Input: a plain expression of digits and + - *. Official constraints: 1 <= length <= 20, numbers in 0..99,
// no sign in front of a number. Visual limit (not a solver limit): at most 6 numbers (5 operators) are drawn.
export const VISUAL_MAX_NUMBERS = 6

export function parseInput(text) {
  const expression = String(text ?? '').trim().replace(/^"(.*)"$/, '$1')
  if (expression.length < 1 || expression.length > 20) throw new Error('The expression must be between 1 and 20 characters.')
  if (!/^\d+([+*-]\d+)*$/.test(expression)) throw new Error('Use digits separated by single operators + - or *, with no leading sign.')
  const parts = expression.split(/([+*-])/)
  const nums = parts.filter((_, index) => index % 2 === 0).map(Number)
  const ops = parts.filter((_, index) => index % 2 === 1)
  if (nums.some(value => value > 99)) throw new Error('Each number in the expression must be from 0 to 99.')
  if (nums.length > VISUAL_MAX_NUMBERS) throw new Error(`Visual limit: at most ${VISUAL_MAX_NUMBERS} numbers can be drawn here.`)
  return { expression, nums, ops }
}

function apply(op, a, b) {
  if (op === '+') return a + b
  if (op === '-') return a - b
  return a * b
}

export function buildTrace(parsed) {
  const { nums, ops } = parsed
  const frames = []
  const memo = new Map()
  const stack = []
  const snapshotMemo = () => [...memo.values()].map(entry => ({ range: [...entry.range], values: [...entry.values] }))
  const snap = (phase, activeLine, message, fields = {}) => frames.push({
    phase, activeLine, message,
    stack: stack.map(range => [...range]),
    memo: snapshotMemo(),
    ...fields,
  })

  function ways(i, j) {
    const key = `${i},${j}`
    stack.push([i, j])
    const single = i === j
    snap('enter', 1, `Solve numbers ${i} to ${j}.`, {
      range: [i, j],
      why: single
        ? `The range starts and ends at number ${i}, so it holds one number and nothing to split.`
        : `The range runs from number ${i} to number ${j}, so it has ${j - i} operator(s) inside. Its values are needed before the operators can combine them.`,
      compare: { left: { label: 'Start index', value: i }, right: { label: 'End index', value: j }, op: '=', verdict: single ? 'Equal, so this is a single number.' : 'Not equal, so the range has operators to split.' },
    })

    if (i === j) {
      snap('leaf', 2, `Only number ${nums[i]} is in this range, so its one value is ${nums[i]}.`, {
        range: [i, j], results: [nums[i]],
        why: `This is a return: the range holds only number ${nums[i]}, so its single value is ${nums[i]} and the call stops here.`,
      })
      stack.pop()
      return [nums[i]]
    }

    if (memo.has(key)) {
      const values = memo.get(key).values
      snap('memo_hit', 3, `Range ${i} to ${j} is already memoised with ${values.length} value(s).`, {
        range: [i, j], results: [...values],
        why: `This is a return: range ${i} to ${j} was solved earlier, so the ${values.length} stored value(s) are reused and the call stops here.`,
      })
      stack.pop()
      return values
    }

    const results = []
    for (let k = i; k < j; k++) {
      snap('split', 5, `Split range ${i} to ${j} at operator ${ops[k]} (between numbers ${k} and ${k + 1}).`, {
        range: [i, j], split: k, op: ops[k], results: [...results],
        why: `Operator ${ops[k]} is chosen as the last one evaluated. Numbers ${i} to ${k} go to the left side and numbers ${k + 1} to ${j} go to the right side.`,
        compare: { left: { label: 'Split index', value: k }, right: { label: 'Last split index', value: j - 1 }, op: k < j - 1 ? '<' : '=', verdict: k < j - 1 ? 'Another split is left, so the loop continues.' : 'This is the last split, so the loop ends after it.' },
      })
      const lefts = ways(i, k)
      const rights = ways(k + 1, j)
      const produced = []
      for (const a of lefts) {
        for (const b of rights) produced.push(apply(ops[k], a, b))
      }
      results.push(...produced)
      snap('combine', 7, `${lefts.length} left value(s) × ${rights.length} right value(s) with ${ops[k]} give [${produced.join(', ')}].`,
        { range: [i, j], split: k, op: ops[k], produced: [...produced], results: [...results],
          why: `Every left value meets every right value with ${ops[k]}. The ${produced.length} result(s) are added to the list for this range.`,
          compare: { left: { label: 'Pairs made', value: produced.length }, right: { label: 'Left × right', value: lefts.length * rights.length }, op: '=', verdict: 'Equal, so every pair was combined once.' } })
    }

    memo.set(key, { range: [i, j], values: results })
    snap('store', 8, `Store ${results.length} value(s) for range ${i} to ${j}.`, {
      range: [i, j], results: [...results],
      why: `The loop stops here because every operator from ${i} to ${j} has been tried. Range ${i} to ${j} keeps ${results.length} value(s) in the memo for later reuse.`,
    })
    stack.pop()
    return results
  }

  const result = ways(0, nums.length - 1)
  snap('done', 9, `Done. ${result.length} value(s) for the whole expression.`, {
    range: [0, nums.length - 1], results: [...result],
    why: `The walk stops here because the whole expression, numbers 0 to ${nums.length - 1}, is solved. Its ${result.length} value(s) are the answer.`,
  })
  return { input: parsed, result: [...result], frames }
}

export { apply }

export const code = [
  'FUNCTION ways(i, j)  -- values of numbers i..j with operators between them',
  '  IF i = j THEN RETURN [number i]',
  '  IF memo has (i, j) THEN RETURN memo[(i, j)]',
  '  results ← empty list',
  '  FOR k FROM i TO j − 1',
  '    lefts ← ways(i, k); rights ← ways(k + 1, j)',
  '    FOR EACH a IN lefts, b IN rights: APPEND apply(op[k], a, b) TO results',
  '  memo[(i, j)] ← results',
  '  RETURN results',
]

export const python = `def diff_ways_to_compute(expression):
    nums, ops = [], []
    number = ''
    for ch in expression:
        if ch.isdigit():
            number += ch
        else:
            nums.append(int(number))
            ops.append(ch)
            number = ''
    nums.append(int(number))
    memo = {}

    def ways(i, j):
        if i == j:
            return [nums[i]]
        if (i, j) in memo:
            return memo[(i, j)]
        results = []
        for k in range(i, j):
            for a in ways(i, k):
                for b in ways(k + 1, j):
                    if ops[k] == '+':
                        results.append(a + b)
                    elif ops[k] == '-':
                        results.append(a - b)
                    else:
                        results.append(a * b)
        memo[(i, j)] = results
        return results

    return ways(0, len(nums) - 1)`

// Pseudocode line -> Python line (the inner ways function starts at Python line 14).
export const pythonLineMap = { 1: 14, 2: 16, 3: 17, 4: 19, 5: 20, 6: 21, 7: 23, 8: 29, 9: 30 }
