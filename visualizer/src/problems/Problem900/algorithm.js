export function parseInput(text) {
  const arr = JSON.parse(text)
  if (!Array.isArray(arr) || arr.length !== 2 || !Array.isArray(arr[0]) || !Array.isArray(arr[1]) || arr[0].length !== arr[1].length) {
    throw new Error('Enter LeetCode style JSON: [["RLEIterator","next",...], [[[3,8,0,9,2,5]],[2],...]].')
  }
  const [names, args] = arr
  if (names.length < 2 || names.length > 40) throw new Error('Use between 2 and 40 operations (visualization cap).')
  const enc = Array.isArray(args[0]) && args[0].length === 1 ? args[0][0] : null
  if (names[0] !== 'RLEIterator' || !Array.isArray(enc)) throw new Error('The first operation must be "RLEIterator" with one argument: the encoding array.')
  if (enc.length < 2 || enc.length > 40 || enc.length % 2 !== 0 || enc.some(v => !Number.isInteger(v) || v < 0 || v > 1000000000)) {
    throw new Error('The encoding must be an even-length array of 2–40 integers between 0 and 1,000,000,000 (count, value pairs).')
  }
  const ops = []
  for (let i = 1; i < names.length; i++) {
    if (names[i] !== 'next') throw new Error(`Operation ${i}: unknown method "${names[i]}" (use next).`)
    if (!Array.isArray(args[i]) || args[i].length !== 1 || !Number.isInteger(args[i][0]) || args[i][0] < 1 || args[i][0] > 1000000000) throw new Error(`Operation ${i}: next needs one integer between 1 and 1,000,000,000.`)
    ops.push(args[i][0])
  }
  return { encoding: [...enc], ops }
}

export function buildTrace({ encoding, ops }) {
  const enc = [...encoding]
  let i = 0
  const log = []
  const results = []
  const frames = [{ phase: 'start', enc: [...enc], i, n: null, current: -1, log: [], pythonLine: 3, activeLine: L('Store the encoding'), why: 'We do this step and repeat it until the skip count fits inside one run or every run is used up. First, store the pairs as (count, value) and point at the first run, so no run is ever expanded into single elements.', message: 'Store the encoding and a pointer i at the first run (count at even index, value at odd index).' }]
  ops.forEach((n0, k) => {
    let n = n0
    frames.push({ phase: 'next', pythonLine: 7, enc: [...enc], i, n, current: k, log: log.concat({ name: 'next', args: [n0] }), activeLine: L('To next(n)'), why: `next(${n0}) must skip ${n0} elements from where the last call stopped. The pointer is kept, so no run is visited twice.`, message: `next(${n0}): we must skip ${n0} element(s) and report the last one skipped.` })
    while (i < enc.length && enc[i] < n) {
      frames.push({ phase: 'skip', enc: [...enc], i, n, current: k, log: log.concat({ name: 'next', args: [n0] }), pythonLine: 8, activeLine: L('subtract that run'), why: `The run at pointer ${i} holds ${enc[i]} copies of ${enc[i + 1]}. That is fewer than the remaining n = ${n}, so every copy in the run is skipped and the target lies further on.`, compare: { left: { label: 'Run copies', value: enc[i] }, right: { label: 'n remaining', value: n }, op: '<', verdict: 'Fewer copies than n, so skip the whole run.' }, message: `Run at ${i} has ${enc[i]} copies of ${enc[i + 1]}, and ${enc[i]} < ${n}, so the whole run is consumed and the target is further on (n becomes ${n - enc[i]}).` })
      n -= enc[i]
      i += 2
    }
    if (i < enc.length) {
      frames.push({ phase: 'take', enc: [...enc], i, n, current: k, log: log.concat({ name: 'next', args: [n0] }), pythonLine: 7, activeLine: L('while pointer i is inside'), why: `The loop stops at pointer ${i} because the run holds ${enc[i]} copies, which is at least the remaining n = ${n}. The target element is inside this run, so the skipping ends here.`, compare: { left: { label: 'Run copies', value: enc[i] }, right: { label: 'n remaining', value: n }, op: '>=', verdict: 'Enough copies, so the loop stops here.' }, message: `Stop skipping: the run at ${i} has ${enc[i]} copies, enough for the remaining ${n}.` })
    }
    let returned
    if (i >= enc.length) {
      returned = -1
      results.push(-1)
      log.push({ name: 'next', args: [n0], returned })
      frames.push({ phase: 'exhaust', enc: [...enc], i, n, current: k, log: [...log], pythonLine: 11, activeLine: L('return -1'), why: `The loop stopped because pointer ${i} is past the last pair, so no run is left with the remaining n = ${n}. The runs ran out before ${n0} elements were skipped, and the answer is -1.`, compare: { left: { label: 'Pointer i', value: i }, right: { label: 'Encoding length', value: enc.length }, op: '>=', verdict: 'The pointer is past the end, so return -1.' }, message: `Every run is used up before ${n0} elements were skipped: return -1.` })
    } else {
      enc[i] -= n
      returned = enc[i + 1]
      results.push(returned)
      log.push({ name: 'next', args: [n0], returned })
      frames.push({ phase: 'take', enc: [...enc], i, n, current: k, log: [...log], pythonLine: 12, activeLine: L('remove n copies'), why: `The run at ${i} still has enough copies for the remaining n = ${n}. Removing ${n} of them leaves ${enc[i]}, and the element reached is its value ${returned}.`, message: `The run at ${i} has at least the remaining ${n}: remove ${n} copies (count becomes ${enc[i]}) and return its value ${returned}.` })
    }
  })
  frames.push({ phase: 'done', enc: [...enc], i, n: null, current: ops.length - 1, log: [...log], pythonLine: 20, activeLine: L('return the value of the run'), why: `All ${ops.length} next() calls are processed, so the iterator is finished. The results in call order are [${results.join(', ')}].`, message: `Results: [${results.join(', ')}].` })
  return { input: { encoding, ops }, result: results, frames }
}

export const code = `Store the encoding as (count, value) pairs and set pointer i to the first pair
To next(n), skip n elements and report the element reached
  while pointer i is inside the encoding and the run at i has fewer than n copies
    subtract that run's count from n and move pointer i forward by one pair
  if pointer i is past the end of the encoding
    return -1
  remove n copies from the run at i
  return the value of the run at i`.split('\n').map((text, index) => ({ line: index + 1, text }))
const L = s => code.findIndex(c => c.text.includes(s)) + 1

export const python = `class RLEIterator:
    def __init__(self, encoding):
        self.enc = list(encoding)
        self.i = 0

    def next(self, n):
        while self.i < len(self.enc) and self.enc[self.i] < n:
            n -= self.enc[self.i]
            self.i += 2
        if self.i >= len(self.enc):
            return -1
        self.enc[self.i] -= n
        return self.enc[self.i + 1]

def rle_iterator(names, args):
    it = RLEIterator(args[0][0])
    results = []
    for arg in args[1:]:
        results.append(it.next(arg[0]))
    return results`
