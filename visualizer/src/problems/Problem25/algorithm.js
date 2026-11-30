// Reverse Nodes in k-Group: reverse each complete group of k nodes by relinking.
// A group with fewer than k nodes left stays in its original order. Frames copy the chain.

export const phases = [
  { id: 'init', label: 'Start', description: 'Create a dummy node in front of the head and point groupPrev at it.' },
  { id: 'find', label: 'Find k-th', description: 'Walk k nodes ahead of groupPrev. If the walk runs out, the rest stays as it is.' },
  { id: 'setup', label: 'Mark group', description: 'Remember groupNext (after the group), and first (the group head). prev starts at groupNext.' },
  { id: 'reverse', label: 'Reverse step', description: 'Detach curr, point it at prev, then move prev and curr one node forward.' },
  { id: 'splice', label: 'Splice group', description: 'Attach the reversed group after groupPrev, then move groupPrev to the old group head, now its tail.' },
  { id: 'done', label: 'Return', description: 'Fewer than k nodes remain, so return dummy.next.' },
]

// Official constraints: 1 <= k <= n <= 5000 and 0 <= Node.val <= 1000.
export function parseInput(text) {
  let parsed
  try {
    parsed = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter an object such as {"list":[1,2,3],"k":2}.')
  }
  const { list, k } = parsed ?? {}
  if (!Array.isArray(list) || !list.every(value => Number.isInteger(value))) throw new Error('"list" must be an array of integers.')
  if (list.length < 1 || list.length > 5000) throw new Error('The list must have between 1 and 5000 nodes.')
  if (list.some(value => value < 0 || value > 1000)) throw new Error('Node values must be between 0 and 1000.')
  if (!Number.isInteger(k) || k < 1 || k > list.length) throw new Error('"k" must be an integer from 1 to the list length.')
  return { list, k }
}

export function buildTrace({ list, k }) {
  const ids = ['dummy', ...list.map((_, index) => `n${index + 1}`)]
  const valueOf = { dummy: null }
  list.forEach((value, index) => { valueOf[`n${index + 1}`] = value })
  const links = {}
  ids.forEach((id, index) => { links[id] = ids[index + 1] ?? null })

  const frames = []
  let groups = 0
  let groupPrev = 'dummy'
  const snapshot = fields => {
    const chain = []
    for (let id = 'dummy'; id; id = links[id]) chain.push({ id, val: valueOf[id] })
    const reached = new Set(chain.map(node => node.id))
    const detached = ids.slice(1).filter(id => !reached.has(id)).map(id => ({ id, val: valueOf[id] }))
    frames.push({ k, groups, groupPrev, kth: null, groupNext: null, first: null, prev: null, curr: null, tmp: null,
      walk: [], chain, detached, why: null, compare: null, ...fields })
  }

  snapshot({ phase: 'init', activeLine: 2, why: 'A dummy node in front of the head gives the first group a predecessor, like every other group.', message: `Create dummy. k = ${k}.` })
  snapshot({ phase: 'init', activeLine: 3, why: 'groupPrev starts at the dummy, the node just before the first group.', message: 'groupPrev = dummy.' })

  for (;;) {
    // Walk k nodes ahead of groupPrev. The walk stops early if the list runs out.
    const walk = []
    let kth = groupPrev
    for (let step = 0; step < k && kth !== null; step++) {
      kth = links[kth]
      walk.push(kth)
    }
    const found = walk.length === k && kth !== null
    const walkIds = walk.filter(id => id !== null)
    snapshot({ phase: 'find', activeLine: 5,
      why: `Walking ${k} step${k === 1 ? '' : 's'} from groupPrev reached ${walkIds.length} node${walkIds.length === 1 ? '' : 's'}, which ${found ? 'is enough for a full group' : `is short of ${k}`}.`,
      compare: { left: { label: 'Nodes after groupPrev', value: walkIds.length }, right: { label: 'k', value: k }, op: found ? '>=' : '<', verdict: found ? 'Enough nodes, so this group is reversed.' : 'Too few nodes, so the rest stays put.' }, walk: walkIds, kth: found ? kth : null,
      message: found ? `The ${k}-th node after groupPrev is node ${valueOf[kth]}.` : `Only ${walkIds.length} node(s) left after groupPrev, fewer than ${k}.` })
    if (!found) {
      snapshot({ phase: 'done', activeLine: 6, why: `Only ${walkIds.length} node${walkIds.length === 1 ? '' : 's'} remain after the last group, fewer than ${k}, so no further group is reversed.`, message: 'Fewer than k nodes remain, so the rest stays in order. Return dummy.next.' })
      break
    }
    snapshot({ phase: 'find', activeLine: 6, why: `The ${k}-th node is node ${valueOf[kth]}, so this group of ${k} is complete and gets reversed.`, walk: walkIds, kth, message: 'kth exists, so this group is reversed.' })

    const groupNext = links[kth]
    snapshot({ phase: 'setup', activeLine: 7, why: `groupNext is node ${groupNext ? valueOf[groupNext] : 'null'}, saved because the splice later needs the node after this group.`, walk: walkIds, kth, groupNext, message: `groupNext = ${groupNext ? valueOf[groupNext] : 'null'}, after the group.` })
    const first = links[groupPrev]
    snapshot({ phase: 'setup', activeLine: 8, why: `first is node ${valueOf[first]}, the head of this group, which becomes its tail after reversing.`, walk: walkIds, kth, groupNext, first, message: `first = node ${valueOf[first]}, the group head.` })
    let prev = groupNext
    let curr = first
    snapshot({ phase: 'setup', activeLine: 9, why: `prev starts at node ${groupNext ? valueOf[groupNext] : 'null'} and curr at node ${valueOf[first]}, so reattachment begins at the group head.`, walk: walkIds, kth, groupNext, first, prev, curr, message: 'prev = groupNext, curr = first.' })

    for (;;) {
      snapshot({ phase: 'reverse', activeLine: 10,
        why: curr === groupNext
          ? `curr has reached node ${groupNext ? valueOf[groupNext] : 'null'}, the node after the group, so reversal stops.`
          : `curr is node ${valueOf[curr]}, still inside the group, so it keeps reversing.`,
        compare: { left: { label: 'curr', value: String(curr ?? 'null') }, right: { label: 'groupNext', value: String(groupNext ?? 'null') }, op: curr === groupNext ? '=' : '≠', verdict: curr === groupNext ? 'Reached the end of the group.' : 'Not at the end, so keep reversing.' }, walk: walkIds, kth, groupNext, first, prev, curr,
        message: curr === groupNext ? 'curr reached groupNext, so the group is reversed.' : 'Group not finished: keep reversing.' })
      if (curr === groupNext) break
      const tmp = links[curr]
      snapshot({ phase: 'reverse', activeLine: 11, why: `tmp saves node ${valueOf[tmp] ?? 'null'} before node ${valueOf[curr]}'s next pointer is overwritten.`, walk: walkIds, kth, groupNext, first, prev, curr, tmp, message: `tmp = curr.next (node ${valueOf[tmp] ?? 'null'}).` })
      links[curr] = prev
      snapshot({ phase: 'reverse', activeLine: 12, why: `Node ${valueOf[curr]} now points back to node ${prev ? valueOf[prev] ?? 'null' : 'null'}, reversing that single link.`, walk: walkIds, kth, groupNext, first, prev, curr, tmp, message: `curr.next = prev: node ${valueOf[curr]} now points backward.` })
      prev = curr
      snapshot({ phase: 'reverse', activeLine: 13, why: `prev moves onto node ${valueOf[curr]}, so the next node can attach behind it.`, walk: walkIds, kth, groupNext, first, prev, curr, tmp, message: `prev = node ${valueOf[curr]}.` })
      curr = tmp
      snapshot({ phase: 'reverse', activeLine: 14, why: `curr moves to node ${valueOf[tmp] ?? 'null'}, the node saved earlier, so the walk continues through the group.`, walk: walkIds, kth, groupNext, first, prev, curr, message: `curr = the saved node.` })
    }

    links[groupPrev] = kth
    snapshot({ phase: 'splice', activeLine: 15, why: `groupPrev now links to node ${valueOf[kth]}, the old k-th node, so the reversed group attaches in place.`, walk: walkIds, kth, groupNext, first, prev, curr: null,
      message: `groupPrev.next = kth: the reversed group starts at ${valueOf[kth]}.` })
    groupPrev = first
    groups += 1
    snapshot({ phase: 'splice', activeLine: 16, why: `Node ${valueOf[first]} is now the group's tail, so it becomes groupPrev for the next group.`, walk: [], kth: null, groupNext: null, first: null, prev: null, curr: null,
      message: `groupPrev = node ${valueOf[first]}, the old group head, now the group tail. Groups reversed: ${groups}.` })
  }

  const finalChain = frames.at(-1).chain
  const result = finalChain.slice(1).map(node => node.val)
  return { input: { list: [...list], k }, result, frames }
}

export const code = [
  'FUNCTION reverseKGroup(head, k)',
  '  dummy ← new node whose next is head',
  '  groupPrev ← dummy',
  '  WHILE TRUE DO',
  '    kth ← the k-th node after groupPrev (null if fewer than k)',
  '    IF kth IS null THEN RETURN dummy.next',
  '    groupNext ← kth.next',
  '    first ← groupPrev.next',
  '    prev ← groupNext ; curr ← first',
  '    WHILE curr ≠ groupNext DO',
  '      tmp ← curr.next',
  '      curr.next ← prev',
  '      prev ← curr',
  '      curr ← tmp',
  '    groupPrev.next ← kth',
  '    groupPrev ← first',
]

export const python = `class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

def reverse_k_group(head, k):
    dummy = ListNode(0, head)
    group_prev = dummy
    while True:
        kth = group_prev
        for _ in range(k):
            kth = kth.next
            if kth is None:
                return dummy.next
        group_next = kth.next
        first = group_prev.next
        prev, curr = group_next, first
        while curr is not group_next:
            tmp = curr.next
            curr.next = prev
            prev = curr
            curr = tmp
        group_prev.next = kth
        group_prev = first`

// Pseudocode line -> Python line, so Python highlights follow the same operation.
export const pythonLineMap = { 1: 6, 2: 7, 3: 8, 4: 9, 5: 10, 6: 13, 7: 15, 8: 16, 9: 17, 10: 18, 11: 19, 12: 20, 13: 21, 14: 22, 15: 23, 16: 24 }
