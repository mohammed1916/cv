export const phases = [
  { id: 'start', label: 'Start', description: 'Every palindrome needs at most one odd-count letter, so count the letters first.' },
  { id: 'count', label: 'Count letters', description: 'Tally each letter of s.' },
  { id: 'odd', label: 'Odd counts', description: 'Each letter with an odd count needs its own palindrome center.' },
  { id: 'decide', label: 'Enough palindromes', description: 'k palindromes need at least k letters in total, and at most k odd letters.' },
  { id: 'done', label: 'Complete', description: 'Return true when k palindromes are possible.' },
]

export const examples = [
  { label: 'Two odd letters, two palindromes', input: '{"s":"banana","k":2}' },
  { label: 'Five odd letters, two palindromes', input: '{"s":"mango","k":2}' },
  { label: 'Five singles', input: '{"s":"brick","k":5}' },
  { label: "One letter, one palindrome", input: "{\"s\":\"a\",\"k\":1}" },
  { label: "Equal pairs split evenly", input: "{\"s\":\"aabb\",\"k\":2}" },
  { label: "Every letter its own palindrome", input: "{\"s\":\"aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa\",\"k\":60}" },
  { label: "Long run: sixty letters", input: "{\"s\":\"ugkmlkugsaamflrbdpkdbnsqjubngjzfaiimvzursoaapxwehgkxntwfrvts\",\"k\":7}" },
]

export function parseInput(text) {
  const data = JSON.parse(text)
  if (!data || typeof data !== 'object' || typeof data.s !== 'string' || !Number.isInteger(data.k)) throw new Error('Use an object with a string s and an integer k, such as {"s":"annabelle","k":2}.')
  if (data.s.length < 1 || data.s.length > 60) throw new Error('s must have 1 to 60 letters in this visualization.')
  if (!/^[a-z]+$/.test(data.s)) throw new Error('s must use lowercase letters only.')
  if (data.k < 1 || data.k > 60) throw new Error('k is an integer from 1 to 60 in this visualization.')
  return { s: data.s, k: data.k }
}

export function buildTrace({ s, k }) {
  if (s.length < k) {
    return { input: { s, k }, result: false, frames: [{ phase: 'start', activeLine: L('const count = new Map()'), pythonLine: P('count = Counter'), snapshot: { rows: [], k, odd: 0 },
      why: 'Every palindrome needs at least one letter, so the letter count is checked against k before any counting.',
      compare: { left: { label: 'Letters', value: s.length }, right: { label: 'k', value: k }, op: '>=', verdict: 'Too few letters, so the answer is false.' },
      message: `Make ${k} palindromes from ${s.length} letters: impossible, since each palindrome needs a letter.` },
    { phase: 'decide', activeLine: L('return odd <= k'), pythonLine: P('return odd <= k'), snapshot: { rows: [], k, odd: 0, result: false },
      why: 'Each palindrome needs at least one letter, so with fewer letters than k the answer is false whatever the letters are.',
      compare: { left: { label: 'Letters', value: s.length }, right: { label: 'k', value: k }, op: '>=', verdict: 'Too few letters, so the answer is false.' },
      message: `${s.length} letter(s) cannot make ${k} palindromes, so the answer is false.`, result: false }] }
  }
  const count = new Map()
  for (const ch of s) count.set(ch, (count.get(ch) || 0) + 1)
  const rows = () => [...count.entries()].sort((a, b) => a[0].localeCompare(b[0])).map(([letter, n]) => ({ letter, count: n, odd: n % 2 === 1 ? 'odd' : '' }))
  const snap = (extra = {}) => ({ rows: rows(), k, odd: 0, ...extra })
  const frames = [{ phase: 'start', activeLine: L('const count = new Map()'), pythonLine: P('count = Counter'), snapshot: snap(),
    why: 'Only the parity of each letter count matters, because a palindrome can hold any even count symmetrically. Counting the letters gives those parities.',
    compare: null,
    message: `Make ${k} palindrome(s) from the ${s.length} letters of ${s}.` }]
  let odd = 0
  for (const [letter, n] of [...count.entries()].sort((a, b) => a[0].localeCompare(b[0]))) {
    if (n % 2 === 1) odd++
    frames.push({ phase: 'odd', activeLine: L('if (n % 2 === 1)'), pythonLine: P('if n % 2'), snapshot: snap({ odd, current: letter }),
      why: n % 2 === 1 ? `${letter} has an odd count, so one copy must sit at a palindrome's center and it adds one odd letter.` : `${letter} has an even count, so all its copies can pair up and it adds no odd letter.`,
      compare: { left: { label: 'Odd letters so far', value: odd }, right: { label: 'k', value: k }, op: '<=', verdict: odd <= k ? 'Still within k, so the palindromes can still be formed.' : 'More odd letters than k palindromes can take.' },
      message: `${letter} appears ${n} time(s)${n % 2 === 1 ? ', an odd count, so it needs a center' : ', an even count'}. Odd letters so far: ${odd}.` })
  }
  frames.push({ phase: 'decide', activeLine: L('return odd <= k'), pythonLine: P('return odd <= k'), snapshot: snap({ odd }),
    why: 'Each odd letter needs its own palindrome center, so the odd count must not exceed k. Each palindrome also needs a letter, which the length check covers.',
    compare: { left: { label: 'Odd letters', value: odd }, right: { label: 'k', value: k }, op: '<=', verdict: odd <= k ? 'Enough palindromes can take the odd letters.' : 'Too many odd letters for k palindromes.' },
    message: `${odd} odd letter(s) against ${k} palindrome(s): ${odd <= k && s.length >= k ? 'enough' : 'not enough'}.` })
  const result = s.length >= k && odd <= k
  frames.push({ phase: 'done', activeLine: L('return odd <= k'), pythonLine: P('return odd <= k'), snapshot: snap({ odd, result }),
    why: 'The checks on letters and odd counts are complete, so their combined result is the answer.',
    compare: null,
    message: `Return ${result}.`, result })
  return { input: { s, k }, result, frames }
}

export const code = `function canConstructKPalindromes(s, k) {
  const count = new Map()
  for (const ch of s) count.set(ch, (count.get(ch) || 0) + 1)
  let odd = 0
  for (const n of count.values()) {
    if (n % 2 === 1) odd++
  }
  return odd <= k && s.length >= k
}`.split('\n').map((text, index) => ({ line: index + 1, text }))
const L = s => code.findIndex(c => c.text.includes(s)) + 1

export const python = `from collections import Counter

def can_construct_k_palindromes(s, k):
    count = Counter(s)
    odd = 0
    for n in count.values():
        if n % 2:
            odd += 1
    return odd <= k and len(s) >= k
`
const P = s => python.split('\n').findIndex(l => l.includes(s)) + 1
export const pythonLineMap = { 1: 4, 2: 5, 3: 6, 4: 7, 5: 8, 6: 9, 7: 10, 8: 10 }
