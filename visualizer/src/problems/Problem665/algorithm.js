export function parseInput(text) {
  const nums = JSON.parse(text)
  if (!Array.isArray(nums) || nums.length < 1 || nums.length > 10000 || nums.some(v => !Number.isInteger(v) || Math.abs(v) > 100000)) throw new Error('Enter a JSON array of 1–10,000 integers from −100,000 to 100,000.')
  return nums
}

// Scan left to right. At the first descent a[i-1] > a[i], lower a[i-1] or raise a[i], whichever keeps the
// previous pair ordered. A second descent means one change is not enough.
export function buildTrace(nums) {
  const a = [...nums]
  let changes = 0
  let result = true
  const frames = [{ phase: 'start', a: [...a], index: 0, changes, fixed: null, activeLine: L('const a = [...nums]'), pythonLine: P('a = list(nums)'), why: 'Idea: we scan adjacent pairs left to right and repeat until the end, counting each place where a value drops. One drop can be repaired by lowering the left value or raising the right one; a second drop means one change is not enough. Nothing has been checked yet.', message: 'Allow at most one change to make the array non-decreasing.' }]
  for (let i = 1; i < a.length; i++) {
    if (a[i - 1] > a[i]) {
      changes++
      if (changes > 1) {
        result = false
        frames.push({ phase: 'fail', a: [...a], index: i, changes, fixed: null, activeLine: L('return false'), pythonLine: P('return False'), compare: { left: { label: 'Changes needed', value: changes }, right: { label: 'Changes allowed', value: 1 }, op: '>', verdict: 'Too many, so the answer is false.' }, why: `The loop stops here because this is a second drop: ${a[i - 1]} > ${a[i]} at index ${i}. The one allowed change is already spent, so the array cannot be fixed.`, message: `Second descent at ${i} (${a[i - 1]} > ${a[i]}): one change is not enough.` })
        break
      }
      const oldI = a[i]
      const prevI1 = a[i - 1]
      const prevI2 = i >= 2 ? a[i - 2] : null
      let fixed
      if (i >= 2 && a[i - 2] > a[i]) { a[i] = a[i - 1]; fixed = i }
      else { a[i - 1] = a[i]; fixed = i - 1 }
      frames.push({ phase: 'fix', a: [...a], index: i, changes, fixed, activeLine: L('a[i] = a[i - 1]'), pythonLine: P('a[i] = a[i - 1]'), compare: prevI2 === null ? null : { left: { label: 'a[i-2]', value: prevI2 }, right: { label: 'a[i]', value: oldI }, op: prevI2 > oldI ? '>' : '<=', verdict: prevI2 > oldI ? 'Raise the right value to a[i-1].' : 'Lower the left value to a[i].' }, why: `The drop ${prevI1} > ${oldI} is the one allowed change, so we repair it at position ${fixed}. ${prevI2 === null ? 'There is no earlier pair, so we lower the left value.' : prevI2 > oldI ? `Since ${prevI2} is above ${oldI}, lowering the left value would break the earlier pair, so we raise ${oldI} instead.` : `Since ${prevI2} is not above ${oldI}, lowering the left value keeps the earlier pair ordered.`}`, message: `Descent at ${i}: change position ${fixed} so the pair before it stays ordered.` })
    } else {
      frames.push({ phase: 'scan', a: [...a], index: i, changes, fixed: null, activeLine: L('for (let i = 1'), pythonLine: P('for i in range(1'), compare: { left: { label: 'Previous value', value: a[i - 1] }, right: { label: 'Current value', value: a[i] }, op: '<=', verdict: 'In order, so nothing to repair.' }, why: `Pair ${a[i - 1]} then ${a[i]} is in order, so this step uses no change and the scan moves on.`, message: `${a[i - 1]} ≤ ${a[i]}: in order.` })
    }
  }
  if (result) frames.push({ phase: 'done', a: [...a], index: a.length - 1, changes, fixed: null, result, activeLine: L('return true'), pythonLine: P('return True'), why: 'The loop stops here because it reached the last pair without a second drop. The single allowed change was enough, so the answer is true.', message: 'At most one change was needed.' })
  return { input: nums, result, frames }
}

const SOURCE = `function checkPossibility(nums) {
  const a = [...nums]
  let changes = 0
  for (let i = 1; i < a.length; i++) {
    if (a[i - 1] > a[i]) {
      changes++
      if (changes > 1) return false
      if (i >= 2 && a[i - 2] > a[i]) a[i] = a[i - 1]
      else a[i - 1] = a[i]
    }
  }
  return true
}`
export const code = SOURCE.split('\n').map((text, index) => ({ line: index + 1, text }))
const L = s => code.findIndex(c => c.text.includes(s)) + 1

export const python = `def check_possibility(nums):
    a = list(nums)
    changes = 0
    for i in range(1, len(a)):
        if a[i - 1] > a[i]:
            changes += 1
            if changes > 1:
                return False
            if i >= 2 and a[i - 2] > a[i]:
                a[i] = a[i - 1]
            else:
                a[i - 1] = a[i]
    return True`
const P = s => python.split('\n').findIndex(t => t.includes(s)) + 1
