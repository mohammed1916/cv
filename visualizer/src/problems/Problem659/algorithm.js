export function parseInput(text) {
  const nums = JSON.parse(text)
  if (!Array.isArray(nums) || nums.length < 1 || nums.length > 10000 || nums.some((v, i) => !Number.isInteger(v) || Math.abs(v) > 10000 || (i && v < nums[i - 1]))) throw new Error('Enter a sorted JSON array of 1–10,000 integers with |v| ≤ 10,000.')
  return nums
}

// Greedy: extend a subsequence ending at x−1 if one exists; otherwise start a new one needing x+1 and x+2.
export function buildTrace(nums) {
  const count = new Map(), tails = new Map()
  for (const v of nums) count.set(v, (count.get(v) ?? 0) + 1)
  const frames = [{ phase: 'start', value: null, tails: {}, pythonLine: P('count, tails = Counter(nums)'), activeLine: L('for (const v of nums) count.set('), why: 'Count every copy first, so each value is used only as often as it appears.', message: 'Count each value; try to extend a subsequence before starting one.' }]
  let ok = true
  for (const v of nums) {
    if (!ok) break
    if (count.get(v) === 0) continue
    count.set(v, count.get(v) - 1)
    if ((tails.get(v - 1) ?? 0) > 0) {
      tails.set(v - 1, tails.get(v - 1) - 1)
      tails.set(v, (tails.get(v) ?? 0) + 1)
      frames.push({ phase: 'extend', value: v, tails: Object.fromEntries(tails), pythonLine: P('tails[x] += 1'), activeLine: L('tails.set(v, (tails.get(v) ?? 0) + 1)'), why: `${v} joins a run that ends at ${v - 1}, so that run grows and no extra value is spent.`, message: `${v} extends a subsequence ending at ${v - 1}.` })
    } else if ((count.get(v + 1) ?? 0) > 0 && (count.get(v + 2) ?? 0) > 0) {
      count.set(v + 1, count.get(v + 1) - 1)
      count.set(v + 2, count.get(v + 2) - 1)
      tails.set(v + 2, (tails.get(v + 2) ?? 0) + 1)
      frames.push({ phase: 'start-new', value: v, tails: Object.fromEntries(tails), pythonLine: P('tails[x + 2] += 1'), activeLine: L('tails.set(v + 2'), why: `${v} cannot extend a run, so it starts ${v}, ${v + 1}, ${v + 2} and uses one spare copy each of ${v + 1} and ${v + 2}.`, message: `${v} starts a new run of length 3: ${v}, ${v + 1}, ${v + 2}.` })
    } else {
      ok = false
      frames.push({ phase: 'reject', value: v, tails: Object.fromEntries(tails), pythonLine: P('return False'), activeLine: L('return false'), compare: { left: { label: `count[${v + 1}]`, value: count.get(v + 1) ?? 0 }, right: { label: 'needed', value: 1 }, op: '>=', verdict: (count.get(v + 1) ?? 0) > 0 ? `${v + 1} is there, but ${v + 2} is missing` : `${v + 1} is missing` }, why: `The loop stops here: ${v} can neither join a run nor start one of three, so no split exists.`, message: `${v} can neither extend a run nor start one of length 3.` })
    }
  }
  frames.push({ phase: 'done', value: null, tails: Object.fromEntries(tails), result: ok, pythonLine: P('return True'), activeLine: L('return true'), why: ok ? 'The loop finished without a rejection, so every value joined a run of at least three.' : 'The loop stopped at the rejected value, so the answer is false.', message: ok ? 'Every value joined a run of length at least 3.' : 'Some value could not be placed.' })
  return { input: nums, result: ok, frames }
}

export const code = `function isPossible(nums) {
  const count = new Map()
  const tails = new Map()
  for (const v of nums) count.set(v, (count.get(v) ?? 0) + 1)
  for (const v of nums) {
    if (count.get(v) === 0) continue
    count.set(v, count.get(v) - 1)
    if ((tails.get(v - 1) ?? 0) > 0) {
      tails.set(v - 1, tails.get(v - 1) - 1)
      tails.set(v, (tails.get(v) ?? 0) + 1)
    } else if ((count.get(v + 1) ?? 0) > 0 && (count.get(v + 2) ?? 0) > 0) {
      count.set(v + 1, count.get(v + 1) - 1)
      count.set(v + 2, count.get(v + 2) - 1)
      tails.set(v + 2, (tails.get(v + 2) ?? 0) + 1)
    } else {
      return false
    }
  }
  return true
}`.split('\n').map((text, index) => ({ line: index + 1, text }))

const L = s => code.findIndex(c => c.text.includes(s)) + 1
const P = s => python.split('\n').findIndex(l => l.includes(s)) + 1

export const python = `from collections import Counter

def is_possible(nums):
    count, tails = Counter(nums), Counter()
    for x in nums:
        if count[x] == 0:
            continue
        count[x] -= 1
        if tails[x - 1] > 0:
            tails[x - 1] -= 1
            tails[x] += 1
        elif count[x + 1] > 0 and count[x + 2] > 0:
            count[x + 1] -= 1
            count[x + 2] -= 1
            tails[x + 2] += 1
        else:
            return False
    return True
`
