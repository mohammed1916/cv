export function parseInput(text) {
  const obj = JSON.parse(text)
  if (!obj || typeof obj !== 'object' || !Number.isInteger(obj.n) || !Array.isArray(obj.dislikes)) throw new Error('Enter JSON like {"n": 4, "dislikes": [[1,2],[1,3],[2,4]]}.')
  const { n, dislikes } = obj
  if (n < 1 || n > 20) throw new Error('n must be between 1 and 20 (visualization cap).')
  if (dislikes.length > 40) throw new Error('At most 40 dislike pairs (visualization cap).')
  const seen = new Set()
  for (const p of dislikes) {
    if (!Array.isArray(p) || p.length !== 2 || p.some(x => !Number.isInteger(x))) throw new Error('Every dislike must be [a, b].')
    const [a, b] = p
    if (a < 1 || b < 1 || a > n || b > n || a >= b) throw new Error('Pairs need 1 ≤ a < b ≤ n.')
    if (seen.has(`${a},${b}`)) throw new Error('Duplicate pairs are not allowed.')
    seen.add(`${a},${b}`)
  }
  return { n, dislikes: dislikes.map(p => [...p]) }
}

export function buildTrace({ n, dislikes }) {
  const graph = Array.from({ length: n + 1 }, () => [])
  for (const [a, b] of dislikes) { graph[a].push(b); graph[b].push(a) }
  const color = Array(n + 1).fill(0)
  const snap = () => color.slice(1)
  const frames = [{ phase: 'start', colors: snap(), node: null, other: null, queue: [], pythonLine: 9, activeLine: L('let color of every person'), why: 'We colour one person, pass the opposite colour across each dislike, and repeat until everyone is coloured or a clash appears. Nobody is coloured yet, so every person starts at 0.', message: 'Everyone starts uncoloured (0). Colours +1 and -1 are the two groups.' }]
  let result = true
  outer:
  for (let start = 1; start <= n; start++) {
    if (color[start]) continue
    color[start] = 1
    const queue = [start]
    frames.push({ phase: 'seed', colors: snap(), node: start, other: null, queue: [...queue], pythonLine: 13, activeLine: L('color start as group 1'), why: `Person ${start} has no colour yet, so no group has reached them. Giving them +1 starts a new two-colouring for this connected group.`, message: `Person ${start} is uncoloured: put them in group +1 and start a BFS for their connected component.` })
    let head = 0
    while (head < queue.length) {
      const u = queue[head++]
      frames.push({ phase: 'visit', colors: snap(), node: u, other: null, queue: queue.slice(head), pythonLine: 16, activeLine: L('take the front person'), why: `Person ${u} is at the front of the queue, so their dislikes are checked before anyone else in this group.`, message: `Dequeue person ${u} (group ${color[u]}). Check everyone they dislike.` })
      for (const v of graph[u]) {
        if (color[v] === color[u]) {
          result = false
          frames.push({ phase: 'conflict', colors: snap(), node: u, other: v, queue: queue.slice(head), pythonLine: 19, activeLine: L('if v has the same group'), why: `The loop stops here because person ${u} dislikes ${v} and both sit in group ${color[u]}. Two groups cannot separate them, so the search breaks out early.`, compare: { left: { label: `Group of ${u}`, value: color[u] }, right: { label: `Group of ${v}`, value: color[v] }, op: '=', verdict: 'Same group, so no valid split.' }, message: `Person ${u} dislikes ${v} but both are in group ${color[u]}: an odd cycle exists, so no valid split. Return False.` })
          break outer
        }
        if (color[v] === 0) {
          color[v] = -color[u]
          queue.push(v)
          frames.push({ phase: 'color', colors: snap(), node: u, other: v, queue: queue.slice(head), pythonLine: 22, activeLine: L('if v is uncoloured'), why: `Person ${v} has no group yet. A dislike forces opposite groups, so ${v} takes the colour opposite to ${u} and waits in the queue.`, compare: { left: { label: `Group of ${v}`, value: 0 }, right: { label: 'Uncoloured mark', value: 0 }, op: '=', verdict: 'Uncoloured, so it takes the opposite group.' }, message: `${v} is uncoloured: dislike across an edge means opposite groups, so ${v} gets ${color[v]} and joins the queue.` })
        } else {
          frames.push({ phase: 'color', colors: snap(), node: u, other: v, queue: queue.slice(head), pythonLine: 20, activeLine: L('otherwise, v is already'), why: `Person ${v} already has a group, and it differs from ${u}. This dislike is satisfied, so nothing changes.`, compare: { left: { label: `Group of ${v}`, value: color[v] }, right: { label: `Group of ${u}`, value: color[u] }, op: '≠', verdict: 'Different groups, so the dislike is satisfied.' }, message: `${v} is already in group ${color[v]}, opposite to ${u}: consistent.` })
        }
      }
    }
  }
  frames.push({ phase: 'done', colors: snap(), node: null, other: null, queue: [], pythonLine: result ? 23 : 19, activeLine: result ? L('return True') : L('if v has the same group'), why: result ? 'The loop stops here because every person has been coloured and no dislike clashed, so a valid split exists.' : 'The loop stops here at the conflict above, so no valid split exists.', message: result ? 'Every component was two-coloured: return True.' : 'Conflict found: return False.' })
  return { input: { n, dislikes }, result, frames }
}

export const code = `build the dislike graph, with an edge in both directions for each dislike
let color of every person be 0 (uncoloured)
for each person start from 1 to n, do
  if start is already coloured, skip it
  color start as group 1, and make a queue holding only start
  while the queue is not empty, do
    take the front person u out of the queue
    for each person v that u dislikes, do
      if v has the same group as u, return False
      if v is uncoloured, give v the opposite group and add v to the queue
      otherwise, v is already in the opposite group: consistent
return True`.split('\n').map((text, index) => ({ line: index + 1, text }))

const L = s => code.findIndex(c => c.text.includes(s)) + 1

export const python = `from collections import deque


def possible_bipartition(n, dislikes):
    graph = [[] for _ in range(n + 1)]
    for a, b in dislikes:
        graph[a].append(b)
        graph[b].append(a)
    color = [0] * (n + 1)
    for start in range(1, n + 1):
        if color[start]:
            continue
        color[start] = 1
        queue = deque([start])
        while queue:
            u = queue.popleft()
            for v in graph[u]:
                if color[v] == color[u]:
                    return False
                if color[v] == 0:
                    color[v] = -color[u]
                    queue.append(v)
    return True
`
