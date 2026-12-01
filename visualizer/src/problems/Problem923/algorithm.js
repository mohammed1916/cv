const MOD = 1000000007
export function parseInput(text) {
  const v = JSON.parse(text)
  if (!v || typeof v !== 'object' || !Array.isArray(v.arr) || !Number.isInteger(v.target)) throw new Error('Enter {"arr": [1,1,2,2,3,3,4,4,5,5], "target": 8}.')
  const { arr, target } = v
  if (arr.length < 3 || arr.length > 40 || arr.some(x => !Number.isInteger(x) || x < 0 || x > 100)) throw new Error('arr must hold 3-40 integers between 0 and 100 (capped at 40 for visualization).')
  if (target < 0 || target > 300) throw new Error('target must be between 0 and 300.')
  return { arr: [...arr], target }
}
const at = s => code.findIndex(c => c.text.includes(s)) + 1
export function buildTrace({ arr: input, target }) {
  const arr = [...input].sort((a, b) => a - b)
  const n = arr.length
  let ans = 0
  const frames = [{ phase: 'start', activeLine: at('sort arr'), pythonLine: 3, i: -1, j: -1, k: -1, ans, why: 'We do this fix-and-scan step for each first index i until i reaches the end of the array. Sorting lets two pointers move in a known direction, so each sum tells us which pointer to move.', compare: null, message: `Sorted: [${arr.join(', ')}]. For each first index i, two pointers j and k scan the rest; sorted order tells which pointer to move.` }]
  for (let i = 0; i < n; i++) {
    let j = i + 1, k = n - 1
    frames.push({ phase: 'fix', activeLine: at('set j to i + 1'), pythonLine: 7, i, j, k, ans, why: `Fix the first value arr[${i}] = ${arr[i]}. The other two indices must come after it, so j starts at ${j} and k starts at the largest index ${k}.`, compare: null, message: `Fix arr[${i}] = ${arr[i]}; search the suffix with j = ${j}, k = ${k}.` })
    while (j < k) {
      const s = arr[i] + arr[j] + arr[k]
      if (s < target) {
        frames.push({ phase: 'move', activeLine: at('increase j by 1'), pythonLine: 11, i, j, k, sum: s, ans, why: `The sum ${s} is below the target ${target}. Every value to the right of j is at least arr[j], so advancing j is the only way to raise the sum.`, compare: { left: { label: 'Sum', value: s }, right: { label: 'Target', value: target }, op: '<', verdict: 'Too small, so advance j.' }, message: `${arr[i]} + ${arr[j]} + ${arr[k]} = ${s} is below ${target}: advance j for a larger sum.` })
        j++
      } else if (s > target) {
        frames.push({ phase: 'move', activeLine: at('decrease k by 1'), pythonLine: 13, i, j, k, sum: s, ans, why: `The sum ${s} is above the target ${target}. Every value left of k is at most arr[k], so retreating k is the only way to lower the sum.`, compare: { left: { label: 'Sum', value: s }, right: { label: 'Target', value: target }, op: '>', verdict: 'Too large, so retreat k.' }, message: `${arr[i]} + ${arr[j]} + ${arr[k]} = ${s} is above ${target}: retreat k for a smaller sum.` })
        k--
      } else if (arr[j] !== arr[k]) {
        let left = 1, right = 1
        const j0 = j, k0 = k
        while (arr[j] === arr[j + 1]) { left++; j++ }
        while (arr[k] === arr[k - 1]) { right++; k-- }
        ans += left * right
        frames.push({ phase: 'count', activeLine: at('add left times right to ans'), pythonLine: 22, i, j: j0, k: k0, j2: j, k2: k, sum: s, ans, why: `The sum equals the target and arr[j] != arr[k], so the two ends are different values. Each copy on the left can pair with each copy on the right, giving ${left} * ${right} = ${left * right} triples at once.`, compare: { left: { label: 'Sum', value: s }, right: { label: 'Target', value: target }, op: '==', verdict: 'Matches, so count the combinations and move past both runs.' }, message: `Sum is ${target}. The value ${arr[j0]} repeats ${left} time(s) on the left and ${arr[k0]} repeats ${right} time(s) on the right: ${left} * ${right} = ${left * right} combinations. Total ${ans}.` })
        j++; k--
      } else {
        const add = (k - j + 1) * (k - j) / 2
        ans += add
        frames.push({ phase: 'pairs', activeLine: at('add (k - j + 1) times (k - j)'), pythonLine: 26, i, j, k, sum: s, ans, why: `The loop stops here for this i because arr[j] and arr[k] are equal. Every index from j to k holds the same value, so any two of those ${k - j + 1} indices form a valid triple with arr[i].`, compare: { left: { label: 'arr[j]', value: arr[j] }, right: { label: 'arr[k]', value: arr[k] }, op: '==', verdict: 'Equal, so count the pairs in the block and stop.' }, message: `Sum is ${target} and arr[j] = arr[k] = ${arr[j]}: every pair among the ${k - j + 1} equal values works, C(${k - j + 1}, 2) = ${add}. Total ${ans}; this i is finished.` })
        break
      }
    }
  }
  const result = ans % MOD
  frames.push({ phase: 'done', activeLine: at('return ans modulo MOD'), pythonLine: 28, i: -1, j: -1, k: -1, ans: result, why: `The loop stops here because every first index i has been processed. The running total is reduced modulo 10^9 + 7 for the answer.`, compare: null, message: `${result} triples sum to ${target} (modulo 10^9 + 7).` })
  return { input: { arr: input, target }, sorted: arr, result, frames }
}
export const code = `Let MOD be 1000000007, sort arr, let n be its length, and set ans to 0
for each index i from 0 to n - 1
  set j to i + 1 and k to n - 1
  while j < k
    let s be arr[i] + arr[j] + arr[k]
    if s < target, increase j by 1
    else if s > target, decrease k by 1
    else if arr[j] is not equal to arr[k]
      count the run of equal values at j (left) and at k (right)
      add left times right to ans, then move j and k past those runs
    else
      add (k - j + 1) times (k - j) divided by 2 to ans, and stop this i
return ans modulo MOD`.split('\n').map((text, index) => ({ line: index + 1, text }))

export const python = `def three_sum_multi(arr, target):
    MOD = 10**9 + 7
    arr = sorted(arr)
    n = len(arr)
    ans = 0
    for i in range(n):
        j, k = i + 1, n - 1
        while j < k:
            s = arr[i] + arr[j] + arr[k]
            if s < target:
                j += 1
            elif s > target:
                k -= 1
            elif arr[j] != arr[k]:
                left = right = 1
                while arr[j] == arr[j + 1]:
                    left += 1
                    j += 1
                while arr[k] == arr[k - 1]:
                    right += 1
                    k -= 1
                ans += left * right
                j += 1
                k -= 1
            else:
                ans += (k - j + 1) * (k - j) // 2
                break
    return ans % MOD`
