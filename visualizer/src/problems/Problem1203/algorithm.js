export function parseInput(text) {
  const input = JSON.parse(text)
  if (!input || typeof input !== 'object' || Array.isArray(input)) throw new Error('Use an object with the keys n, m, group and before_items.')
  const { n, m, group, before_items: before } = input
  if (!Number.isInteger(n) || n < 1 || n > 8) throw new Error('n must be an integer from 1 to 8.')
  if (!Number.isInteger(m) || m < 1 || m > n) throw new Error('m must be an integer from 1 to n.')
  if (!Array.isArray(group) || group.length !== n || group.some(g => !Number.isInteger(g) || g < -1 || g >= m)) throw new Error('group needs n entries, each -1 (no group) or a group id from 0 to m-1.')
  if (!Array.isArray(before) || before.length !== n) throw new Error('before_items needs one list for each of the n items.')
  before.forEach((list, i) => {
    if (!Array.isArray(list) || list.some(j => !Number.isInteger(j) || j < 0 || j >= n || j === i)) throw new Error(`before_items[${i}] must list other item indices from 0 to n-1.`)
  })
  return { n, m, group, before_items: before }
}

// The displayed solution is the Python below. Each frame names the line it executes.
export const python = `class Solution:
    def sortItems(self, n: int, m: int, group: list[int],
                  beforeItems: list[list[int]]) -> list[int]:

        # PHASE 1: Topological Sort using Kahn's Algorithm
        def toposort(before):

            # Create adjacency list
            # after[u] = nodes that depend on u
            after = [[] for _ in before]

            # Build graph
            for v, earlier in enumerate(before):
                for u in earlier:
                    after[u].append(v)

            # Calculate indegree of every node
            # need[v] = number of dependencies of v
            need = list(map(len, before))

            # Add nodes having indegree 0 to the queue
            ready = [
                v for v, count in enumerate(need)
                if count == 0
            ]

            # Process nodes using BFS
            # The ready list grows as new nodes become ready
            for u in ready:

                # Visit all nodes that depend on u
                for v in after[u]:

                    # One dependency is now satisfied
                    need[v] -= 1

                    # If no dependencies remain, add to queue
                    if need[v] == 0:
                        ready.append(v)

            # If all nodes are processed, return topological order
            # Otherwise, a cycle exists, so return []
            return ready if len(ready) == len(before) else []


        # PHASE 2: Assign unique groups to ungrouped items
        # If group[i] == -1, create a new unique group for item i
        # m + i ensures the new group ID doesn't clash with existing groups
        group = [
            g if g >= 0 else m + i
            for i, g in enumerate(group)
        ]


        # PHASE 3: Build the group dependency graph
        # Total groups = original groups + newly created groups
        before_groups = [[] for _ in range(m + n)]

        for i, g in enumerate(group):

            # Check all items that must come before item i
            for j in beforeItems[i]:

                # If both items belong to different groups,
                # the dependency also exists between their groups
                if group[j] != g:
                    before_groups[g].append(group[j])


        # PHASE 4: Topological sort individual items
        # This ensures all item dependencies are satisfied
        items = toposort(beforeItems)


        # PHASE 5: Topological sort groups
        # This ensures groups are arranged in valid order
        groups = toposort(before_groups)


        # PHASE 6: Check whether a valid ordering exists
        # If either item graph or group graph has a cycle,
        # no valid answer is possible
        if not items or not groups:
            return []


        # PHASE 7: Create a dictionary to store group positions
        # Example: groups = [2, 0, 1]
        # rank = {2: 0, 0: 1, 1: 2}
        rank = {
            g: r
            for r, g in enumerate(groups)
        }


        # PHASE 8: Final sorting
        # Sort items according to their group's rank
        # Items belonging to the same group stay together
        # Python's stable sorting preserves their relative order
        return sorted(
            items,
            key=lambda i: rank[group[i]]
        )`

export const code = python.split('\n').map((text, index) => ({ line: index + 1, text }))
const P = marker => python.split('\n').findIndex(line => line.includes(marker)) + 1

// Mirrors the Python above step for step. Each frame records the stage, the queue state and the answer so far.
export function buildTrace(input) {
  const { n, m, group: rawGroup, before_items: beforeItems } = input
  const frames = []
  const group = rawGroup.map((g, i) => (g >= 0 ? g : m + i))
  let answer = []
  const emit = (kind, marker, message, why, extra = {}) => frames.push({
    kind, pythonLine: P(marker), message, why, group, answer: [...answer], stage: null, ...extra,
  })

  emit('start', 'def sortItems', 'Start with an empty answer.',
    `The answer is built in two layers. First the groups are put in order, then the items inside that group order. Nothing is placed yet.`)

  emit('assign', 'group = [', 'Give every loose item its own private group.',
    `An item with group -1 cannot share a group, so it becomes group ${m} onward. Groups ${m} to ${m + n - 1} hold these loose items; real group ids are kept as given.`)

  const toposort = (stage, before) => {
    const count = before.length
    const after = Array.from({ length: count }, () => [])
    before.forEach((earlier, v) => earlier.forEach(u => after[u].push(v)))
    const need = before.map(list => list.length)
    const ready = []
    for (let v = 0; v < count; v++) if (need[v] === 0) ready.push(v)
    emit(stage, 'need = list(map(len', `${stage === 'items' ? 'Items' : 'Groups'} with nothing to wait for start the queue: ${ready.length ? ready.join(', ') : 'none'}.`,
      `need[v] counts the prerequisites still unplaced for v. Any v at zero can be placed now, so the queue starts with those.`, { stage, need: [...need], ready: [...ready], edges: stage === 'items' ? itemEdges : groupEdges })
    for (let k = 0; k < ready.length; k++) {
      const u = ready[k]
      emit(stage, 'for u in ready', `Visit ${u}. Placing it releases whoever was waiting only for it.`,
        `${stage === 'items' ? 'Item' : 'Group'} ${u} is next in the queue, so its outgoing arrows are followed to lower the counts of the waiting nodes.`, { stage, need: [...need], ready: ready.slice(0, k + 1), current: u })
      for (const v of after[u]) {
        need[v] -= 1
        if (need[v] === 0) {
          ready.push(v)
          emit(stage, 'ready.append(v)', `${v} now has nothing left to wait for, so it joins the queue.`,
            `The last prerequisite of ${v} was ${u}. Its count dropped to zero, so ${v} is appended and will be visited later in this pass.`, { stage, need: [...need], ready: [...ready], current: u, released: v })
        }
      }
    }
    const complete = ready.length === count
    emit(stage, 'return ready if', complete ? `All ${count} ${stage} are in order.` : `Only ${ready.length} of ${count} ${stage} could be placed.`,
      complete ? 'Every node was placed, so this order respects every arrow.' : 'Some nodes still wait for each other around a cycle, so no order exists.',
      { stage, need: [...need], ready: [...ready], cycle: !complete })
    return complete ? ready : []
  }

  const itemEdges = []
  const groupEdges = []
  for (let i = 0; i < n; i++) {
    for (const j of beforeItems[i]) {
      itemEdges.push([j, i])
    }
  }
  const beforeGroups = Array.from({ length: m + n }, () => [])
  for (let i = 0; i < n; i++) {
    const g = group[i]
    for (const j of beforeItems[i]) {
      if (group[j] !== g) { beforeGroups[g].push(group[j]); groupEdges.push([group[j], g]) }
    }
  }
  emit('graph', 'before_groups[g].append', `${itemEdges.length} item arrows and ${groupEdges.length} group arrows.`,
    'Every item arrow j to i says j comes first. An arrow between items of different groups also becomes a group arrow, so whole groups can be ordered.',
    { edges: itemEdges, groupEdges })

  const items = toposort('items', beforeItems)
  const groups = toposort('groups', beforeGroups)
  const rank = {}
  groups.forEach((g, r) => { rank[g] = r })
  emit('rank', '        rank = {', groups.length ? `Group order: ${groups.join(', ')}.` : 'No group order exists.',
    'Each group gets its position in the group order. Every item will take the position of its group.', { ranks: { ...rank } })

  if (!items.length || !groups.length) {
    emit('fail', 'return sorted(', 'A cycle means no valid order exists, so the answer is empty.',
      'One of the two sorts could not place every node, so no line can satisfy both rules. The answer is [].')
    return { input, groups: group, result: [], frames }
  }

  const sorted = [...items].sort((a, b) => rank[group[a]] - rank[group[b]])
  for (const item of sorted) {
    answer.push(item)
    emit('merge', 'return sorted(', `Item ${item} joins group ${group[item]}, which sits at rank ${rank[group[item]]}.`,
      `Sorting by group rank keeps each group contiguous. The sort is stable, so items inside the group keep the order the item sort gave them, which already respects their dependencies.`,
      { item, ranks: { ...rank } })
  }
  emit('done', 'return sorted(', `Answer: [${answer.join(', ')}].`,
    'Every item is placed. Every arrow points forward, and each group forms one run.', { item: null, ranks: { ...rank } })
  return { input, groups: group, result: answer, frames }
}
