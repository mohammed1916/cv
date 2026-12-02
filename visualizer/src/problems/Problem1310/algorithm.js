export const phases = [
  { id: 'start', label: 'Start', description: 'Begin with the empty prefix, whose XOR is 0.' },
  { id: 'prefix', label: 'Build prefix', description: 'Each prefix XOR is the previous prefix XOR combined with the next value.' },
  { id: 'query', label: 'Read query', description: 'A query asks for the XOR from index l through index r.' },
  { id: 'answer', label: 'Answer query', description: 'XOR of the range equals prefix[r + 1] XOR prefix[l], because the shared part cancels.' },
  { id: 'done', label: 'Complete', description: 'Every query has an answer.' },
]

export const examples = [
  { label: "Small array", input: "{\"arr\":[2,5,1,9],\"queries\":[[0,1],[1,3],[0,3],[2,2]]}" },
  { label: "Single-element and full ranges", input: "{\"arr\":[6,3,12,5,9],\"queries\":[[4,4],[0,4],[1,2]]}" },
  { label: "Equal values cancel", input: "{\"arr\":[7,7,7],\"queries\":[[0,1],[0,2],[2,2]]}" },
  { label: "Long run: ten values, six queries", input: "{\"arr\":[14,3,8,21,6,9,11,2,30,5],\"queries\":[[0,9],[2,5],[3,3],[1,7],[4,8],[6,9]]}" },
]

export function parseInput(text) {
  const data = JSON.parse(text)
  if (!data || typeof data !== 'object' || !Array.isArray(data.arr) || !Array.isArray(data.queries)) throw new Error('Use an object with arr and queries, such as {"arr":[1,3],"queries":[[0,1]]}.')
  if (data.arr.length < 1 || data.arr.length > 40) throw new Error('arr must have 1 to 40 values in this visualization.')
  if (!data.arr.every(v => Number.isInteger(v) && v >= 1 && v <= 1000)) throw new Error('arr values must be integers from 1 to 1000.')
  if (data.queries.length < 1 || data.queries.length > 20) throw new Error('Use 1 to 20 queries in this visualization.')
  for (const q of data.queries) {
    if (!Array.isArray(q) || q.length !== 2 || !q.every(Number.isInteger) || q[0] < 0 || q[1] >= data.arr.length || q[0] > q[1]) {
      throw new Error(`Query ${JSON.stringify(q)} must be [l, r] with 0 <= l <= r < arr.length.`)
    }
  }
  return { arr: data.arr, queries: data.queries }
}

export function buildTrace({ arr, queries }) {
  const pre = [0]
  const answer = []
  const snap = (extra = {}) => ({ arr, pre: [...pre], answer: [...answer], ...extra })
  const frames = [{ phase: 'start', activeLine: L('const pre = [0]'), pythonLine: P('pre = [0]'), snapshot: snap(), why: 'The XOR of no values is 0. Starting from that empty prefix lets the first real prefix follow the same rule as every later one.', compare: null,
    message: 'The empty prefix before index 0 has XOR 0.' }]
  for (const v of arr) {
    pre.push(pre[pre.length - 1] ^ v)
    frames.push({ phase: 'prefix', activeLine: L('pre.push('), pythonLine: P('pre.append'), snapshot: snap({ built: pre.length - 1 }),
      why: `Each prefix holds the XOR of every value up to its position, so the new prefix is the previous one XOR-ed with ${v}.`, compare: null,
      message: `Add ${v} to the running XOR: prefix ${pre.length - 1} is now ${pre[pre.length - 1]}.` })
  }
  for (const [l, r] of queries) {
    frames.push({ phase: 'query', activeLine: L('for (const [l, r] of queries)'), pythonLine: P('for l, r in queries'), snapshot: snap({ l, r }),
      why: 'A query names one range. Its left and right ends must be in order, or the range would be empty, so that is checked before any lookup.', compare: { left: { label: 'l', value: l }, right: { label: 'r', value: r }, op: '<=', verdict: l <= r ? 'The range is valid, so the two prefixes can be read.' : 'The range is reversed.' },
      message: `Query [${l}, ${r}] asks for the XOR of arr[${l}] through arr[${r}].` })
    const value = pre[r + 1] ^ pre[l]
    answer.push(value)
    frames.push({ phase: 'answer', activeLine: L('answer.push('), pythonLine: P('answer.append'), snapshot: snap({ l, r, value }),
      why: 'XOR cancels a value that appears twice. The prefix before l and the prefix through r share everything before l, so only arr[l] through arr[r] remain.', compare: null,
      message: `prefix[${r + 1}] XOR prefix[${l}] = ${pre[r + 1]} XOR ${pre[l]} = ${value}.` })
  }
  frames.push({ phase: 'done', activeLine: L('return answer'), pythonLine: P('return answer'), snapshot: snap(), why: 'Every query has been answered from the prefix table, so the answers are returned in the order the queries were given.', compare: null,
    message: `Return ${JSON.stringify(answer)}.`, result: answer })
  return { input: { arr, queries }, result: answer, frames }
}

export const code = `function xorQueries(arr, queries) {
  const pre = [0]
  for (const v of arr) pre.push(pre[pre.length - 1] ^ v)
  const answer = []
  for (const [l, r] of queries) {
    answer.push(pre[r + 1] ^ pre[l])
  }
  return answer
}`.split('\n').map((text, index) => ({ line: index + 1, text }))
const L = s => code.findIndex(c => c.text.includes(s)) + 1

export const python = `def xor_queries(arr, queries):
    pre = [0]
    for v in arr:
        pre.append(pre[-1] ^ v)
    answer = []
    for l, r in queries:
        answer.append(pre[r + 1] ^ pre[l])
    return answer
`
const P = s => python.split('\n').findIndex(l => l.includes(s)) + 1
