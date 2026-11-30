// Two pointers: each pointer walks its own list, then jumps to the other list's head at the end.
// Both walks cover the same total distance, so they meet at the first shared node, or at null.
// Visual limits (not official bounds): each list has up to 20 nodes with values 0 to 99.

export const phases = [
  { id: 'start', label: 'Heads', description: 'pa starts at the head of list A and pb at the head of list B.' },
  { id: 'compare', label: 'Compare pointers', description: 'Stop when both pointers reference the same node object, including both null.' },
  { id: 'advance', label: 'Advance and switch', description: 'Move each pointer one node; at the end of its list, a pointer jumps to the other list head.' },
  { id: 'done', label: 'Return', description: 'Return the shared node, or null when the lists never meet.' },
]

export const code = [
  'FUNCTION getIntersectionNode(headA, headB)',
  '    pa ← headA; pb ← headB',
  '    WHILE pa is not pb',
  '        pa ← pa.next if pa exists, else headB',
  '        pb ← pb.next if pb exists, else headA',
  '    RETURN pa',
].map((text, index) => ({ line: index + 1, text }))

export const python = `def getIntersectionNode(headA, headB):
    pa, pb = headA, headB
    while pa is not pb:
        pa = pa.next if pa else headB
        pb = pb.next if pb else headA
    return pa`

export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6 }

const isInt = v => Number.isInteger(v) && v >= 0 && v <= 99
const isList = v => Array.isArray(v) && v.length <= 20 && v.every(isInt)

export function parseInput(text) {
  let data
  try {
    data = JSON.parse(text)
  } catch {
    throw new Error('Enter JSON like {"a":[...],"b":[...],"tail":[...]}.')
  }
  if (!isList(data?.a) || !isList(data?.b) || !isList(data?.tail)) {
    throw new Error('a, b and tail must be arrays of up to 20 integers from 0 to 99.')
  }
  return { a: [...data.a], b: [...data.b], tail: [...data.tail] }
}

// Own nodes are distinct objects; the tail is one chain of nodes that both lists reach.
function buildNodes({ a, b, tail }) {
  const tailNodes = tail.map((value, i) => ({ label: `t${i}`, value, shared: true, next: null }))
  for (let i = 0; i + 1 < tailNodes.length; i++) tailNodes[i].next = tailNodes[i + 1]
  const chain = (prefix, values) => {
    const own = values.map((value, i) => ({ label: `${prefix}${i}`, value, shared: false, next: null }))
    const all = [...own, ...tailNodes]
    for (let i = 0; i + 1 < all.length; i++) all[i].next = all[i + 1]
    return all
  }
  return { chainA: chain('a', a), chainB: chain('b', b) }
}

export function buildTrace({ a, b, tail }) {
  const { chainA, chainB } = buildNodes({ a, b, tail })
  const headA = chainA[0] || null
  const headB = chainB[0] || null
  const label = node => (node ? node.label : 'null')
  const describe = chain => chain.map(node => ({ label: node.label, value: node.value, shared: node.shared }))
  const lists = { a: describe(chainA), b: describe(chainB) }

  let pa = headA
  let pb = headB
  let stepsA = 0
  let stepsB = 0
  // Frames copy only labels and counters, never node objects, so each frame is a complete snapshot.
  const snap = extra => ({ pa: label(pa), pb: label(pb), stepsA, stepsB, ...extra })
  const frames = [{ phase: 'start', activeLine: 2, why: `We do this step and repeat it until pa and pb reference the same node, or both are null. pa starts at ${label(headA)} and pb at ${label(headB)}, each at its own list head.`, compare: null, message: `pa starts at ${label(headA)} and pb starts at ${label(headB)}.`, ...snap() }]
  for (;;) {
    const same = pa === pb
    frames.push({
      phase: 'compare', activeLine: 3, ...snap({ same }),
      why: same
        ? `pa and pb both reference ${label(pa)}, so the loop condition is false.`
        : `pa is ${label(pa)} and pb is ${label(pb)}. They are different node objects, so the loop condition is true and the walk continues.`,
      compare: { left: { label: 'pa', value: label(pa) }, right: { label: 'pb', value: label(pb) }, op: same ? '=' : '≠', verdict: same ? 'Same node object, so stop.' : 'Different node objects, so keep walking.' },
      message: same ? `${label(pa)} and ${label(pb)} are the same node object, so stop.` : `${label(pa)} and ${label(pb)} are different node objects, so keep walking.`,
    })
    if (same) break
    const jumpA = pa === null
    const jumpB = pb === null
    if (pa) stepsA++
    if (pb) stepsB++
    pa = pa ? pa.next : headB
    pb = pb ? pb.next : headA
    const jumps = [jumpA && `pa ran off list A and jumps to ${label(pa)} at the head of list B`, jumpB && `pb ran off list B and jumps to ${label(pb)} at the head of list A`].filter(Boolean)
    frames.push({ phase: 'advance', activeLine: 5, why: `Each pointer moves one node. ${jumps.length ? jumps.join('; ') + ', so both walks cover the same total distance.' : `Neither pointer ran off its list, so pa moves to ${label(pa)} and pb to ${label(pb)}.`}`, compare: null, ...snap(), message: `pa is now ${label(pa)} and pb is now ${label(pb)}. A pointer that ran off its list jumped to the other head.` })
  }
  const result = label(pa)
  frames.push({
    phase: 'done', activeLine: 6, why: `The loop stops here because pa and pb now both reference ${label(pa)}, so the loop condition is false. That node is the answer.`, compare: null, ...snap({ same: true }),
    message: `Return ${result === 'null' ? 'null: the lists do not intersect' : `the shared node ${result}`}.`,
  })
  return { input: { a, b, tail }, result, lists, frames }
}
