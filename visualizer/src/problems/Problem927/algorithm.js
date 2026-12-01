export function parseInput(text) {
  const arr = JSON.parse(text)
  if (!Array.isArray(arr) || arr.length < 3 || arr.length > 100 || arr.some(x => x !== 0 && x !== 1)) throw new Error('Enter a JSON array of 3-100 values, each 0 or 1 (capped at 100 for visualization).')
  return [...arr]
}
const at = (s, nth = 0) => code.map((c, i) => [c, i]).filter(([c]) => c.text.includes(s))[nth][1] + 1
export function buildTrace(arr) {
  const n = arr.length
  const frames = [{ phase: 'start', activeLine: at('Let n be the length of arr'), pythonLine: 2, starts: [], t: -1, why: 'We do this check and repeat it across the three parts until we find a split or prove none exists. Each part must read the same binary value, so each part needs the same number of ones.', compare: null, message: 'Each part must be the same binary number (leading zeros allowed), so each part must contain the same number of ones.' }]
  const finish = (result, line, py, message, why = message) => {
    frames.push({ phase: 'done', activeLine: line, pythonLine: py, starts: [], t: -1, result, why, compare: null, message })
    return { input: [...arr], result, frames }
  }
  const ones = arr.reduce((a, b) => a + b, 0)
  frames.push({ phase: 'count', activeLine: at('let ones be the number'), pythonLine: 3, ones, starts: [], t: -1, why: `Counting the ones tells us whether they can be split into three equal groups. There are ${ones}, and each part needs an equal share.`, compare: { left: { label: 'Ones mod 3', value: ones % 3 }, right: { label: 'Zero remainder', value: 0 }, op: ones % 3 ? '!=' : '==', verdict: ones % 3 ? 'Not divisible, so no split exists.' : 'Divisible, so each part gets an equal share.' }, message: `The array has ${ones} one(s).` })
  if (ones === 0) return finish([0, n - 1], at('return [0, n - 1]'), 5, 'No ones: every part is 0, so cut after index 0 and before index n-1.', 'The loop stops here because there are no ones. Every part is all zeros, so any two cuts work.')
  if (ones % 3) return finish([-1, -1], at('return [-1, -1]'), 7, `${ones} is not divisible by 3, so the ones cannot be shared equally.`, `The loop stops here because ${ones} ones cannot split into three equal groups, so no split exists.`)
  const k = ones / 3
  const idx = []
  arr.forEach((x, i) => { if (x) idx.push(i) })
  const a = idx[0], b = idx[k], c = idx[2 * k]
  const tail = n - c
  frames.push({ phase: 'locate', activeLine: at('set a, b, c to the first one'), pythonLine: 10, ones, starts: [a, b, c], tail, t: -1, why: `Each part holds ${k} one(s), so the first one of each part sits at index ${a}, ${b} and ${c}. Part 3 has ${tail} digits from ${c} to the end, and the other parts must match those digits.`, compare: null, message: `Each part has ${k} one(s). The first one of each part is at ${a}, ${b}, ${c}. Part 3 runs from ${c} to the end, so every part must read ${tail} digits from its first one (that includes the trailing zeros).` })
  for (let t = 0; t < tail; t++) {
    const same = arr[a + t] === arr[b + t] && arr[b + t] === arr[c + t]
    frames.push({ phase: same ? 'compare' : 'mismatch', activeLine: at('if not (arr[a + t] == arr[b + t] == arr[c + t])'), pythonLine: 13, ones, starts: [a, b, c], tail, t,
      why: same ? `Offset ${t} matches in all three parts, so this digit is safe. The loop repeats for the next offset.` : `The loop stops here because the digit at offset ${t} differs between the parts, so no equal split can exist.`,
      compare: { left: { label: `arr[${a + t}]`, value: arr[a + t] }, right: { label: `arr[${b + t}]`, value: arr[b + t] }, op: arr[a + t] === arr[b + t] ? '==' : '!=', verdict: arr[a + t] === arr[b + t] ? 'These match. Check part 3 next.' : 'These differ, so the split fails.' },
      message: same ? `Offset ${t}: arr[${a + t}], arr[${b + t}], arr[${c + t}] are all ${arr[c + t]}.` : `Offset ${t}: arr[${a + t}]=${arr[a + t]}, arr[${b + t}]=${arr[b + t]}, arr[${c + t}]=${arr[c + t]} differ, so no valid split exists.` })
    if (!same) return finish([-1, -1], at('return [-1, -1]', 1), 14, 'Mismatch found: return [-1, -1].', `The loop stops here at offset ${t} because the parts disagree, so we backtrack to no answer and return [-1, -1].`)
  }
  const overlap = a + tail > b || b + tail > c
  frames.push({ phase: 'check', activeLine: at('if a + tail > b or b + tail > c'), pythonLine: 15, ones, starts: [a, b, c], tail, t: tail - 1,
    why: overlap ? `The digits all match, but the windows overlap, so the cut would be invalid. Part 1 ends at ${a + tail - 1}, past the start of part 2 at ${b}.` : `The digits all match and the three windows are disjoint. Each part is ${tail} digits long, so the cut positions are fixed.`,
    compare: { left: { label: 'End of part 1', value: a + tail }, right: { label: 'Start of part 2', value: b }, op: overlap ? '>' : '<=', verdict: overlap ? 'Overlap, so no valid split.' : 'No overlap, so the split is valid.' },
    message: overlap ? `Part 1 would end at ${a + tail - 1} and run into the next part's first one at ${b}, or part 2 would reach ${c}: the parts overlap.` : `The windows [${a}, ${a + tail}), [${b}, ${b + tail}), [${c}, ${n}) are disjoint and equal. Cut after ${a + tail - 1} and before ${b + tail}.` })
  if (overlap) return finish([-1, -1], at('return [-1, -1]', 2), 16, 'Overlapping parts: return [-1, -1].', 'The loop stops here because the windows overlap, so the split is rejected and we return [-1, -1].')
  return finish([a + tail - 1, b + tail], at('return [a + tail - 1'), 17, `Answer: [${a + tail - 1}, ${b + tail}].`, `All ${tail} offsets matched and the windows do not overlap, so we return the cut positions [${a + tail - 1}, ${b + tail}].`)
}
export const code = `Let n be the length of arr
let ones be the number of ones in arr
if ones is 0, return [0, n - 1]
if ones is not divisible by 3, return [-1, -1]
let k be ones divided by 3, and let idx be the positions of all ones in arr
set a, b, c to the first one of part 1, part 2 and part 3 (idx[0], idx[k], idx[2k])
let tail be n - c, the number of digits from c to the end
for each offset t from 0 to tail - 1
  if not (arr[a + t] == arr[b + t] == arr[c + t]), return [-1, -1]
if a + tail > b or b + tail > c, return [-1, -1]
return [a + tail - 1, b + tail]`.split('\n').map((text, index) => ({ line: index + 1, text }))
export const python = `def three_equal_parts(arr):
    n = len(arr)
    ones = sum(arr)
    if ones == 0:
        return [0, n - 1]
    if ones % 3:
        return [-1, -1]
    k = ones // 3
    idx = [i for i, x in enumerate(arr) if x]
    a, b, c = idx[0], idx[k], idx[2 * k]
    tail = n - c
    for t in range(tail):
        if not (arr[a + t] == arr[b + t] == arr[c + t]):
            return [-1, -1]
    if a + tail > b or b + tail > c:
        return [-1, -1]
    return [a + tail - 1, b + tail]`
