export function parseInput(text) {
  const arr = JSON.parse(text)
  const ok = Array.isArray(arr) && arr.length >= 1 && arr.length <= 10 && arr.every(x => Number.isInteger(x)) && [...arr].sort((a, b) => a - b).every((v, i) => v === i)
  if (!ok) throw new Error('Enter a JSON permutation of 0..n-1 with 1-10 elements, e.g. [1,0,2,3,4] (LeetCode limit n <= 10).')
  return arr
}
export function buildTrace(arr) {
  const frames = [{ phase: 'start', activeLine: L('mx = 0'), pythonLine: 2, index: -1, prefixMax: -1, cuts: [], count: 0, why: 'We scan left to right and repeat: track the running maximum, and cut a chunk whenever it equals the index, until the permutation ends. Nothing is scanned yet, so there is no maximum and no cut.', message: 'Because arr is a permutation of 0..n-1, prefix [0..i] is a finished chunk exactly when its maximum is i.' }]
  let mx = 0, count = 0
  const cuts = []
  arr.forEach((x, i) => {
    mx = Math.max(mx, x)
    frames.push({ phase: 'scan', activeLine: L('mx = Math.max'), pythonLine: 4, index: i, prefixMax: mx, cuts: [...cuts], count, why: `The prefix [0..${i}] has ${i + 1} distinct values, all from 0..n-1, so its maximum is at least ${i}. ${mx === i ? 'It is exactly i, so the prefix is a finished chunk.' : `It is ${mx}, above ${i}, so the prefix still reaches values that belong to later positions and cannot be cut.`}`, compare: { left: { label: 'Prefix max', value: mx }, right: { label: 'Index', value: i }, op: mx === i ? '=' : '>', verdict: mx === i ? 'Equal, so the prefix is a chunk.' : 'Larger, so keep extending the chunk.' }, message: `Prefix max after index ${i} is ${mx}; compare with index ${i}.` })
    if (mx === i) {
      count++
      cuts.push(i)
      frames.push({ phase: 'cut', activeLine: L('ans = ans + 1'), pythonLine: 6, index: i, prefixMax: mx, cuts: [...cuts], count, why: `The maximum ${mx} equals index ${i}, so the prefix holds exactly the values 0..${i}. Sorting it alone gives the right slice of the sorted array, so this is a cut.`, message: `Max ${mx} equals index ${i}: the prefix holds exactly the values 0..${i}, so cut here. Chunks: ${count}.` })
    }
  })
  frames.push({ phase: 'done', activeLine: L('return ans'), pythonLine: 7, index: arr.length - 1, prefixMax: mx, cuts: [...cuts], count, why: `The loop stops here because every index from 0 to ${arr.length - 1} has been scanned. The cuts counted along the way give ${count} chunks, the most possible.`, message: `Maximum number of chunks: ${count}.` })
  return { input: [...arr], result: count, frames }
}
export const code = `function maxChunksToSorted(arr) {
  let mx = 0
  let ans = 0
  for (let i = 0; i < arr.length; i++) {
    mx = Math.max(mx, arr[i])
    if (mx === i) ans = ans + 1
  }
  return ans
}`.split('\n').map((text, index) => ({ line: index + 1, text }))

const L = s => code.findIndex(c => c.text.includes(s)) + 1

export const python = `def max_chunks_to_sorted(arr):
    mx = ans = 0
    for i, x in enumerate(arr):
        mx = max(mx, x)
        if mx == i:
            ans += 1
    return ans`
