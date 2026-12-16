// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the shortest-time search over states: who is left, where the boat is, and the stage.

const SIMILAR = [
  { number: 743, title: 'Network Delay Time', relation: 'similar_to', pattern: 'settle the earliest-arriving state first with a heap' },
  { number: 1928, title: 'Minimum Cost to Reach Destination in Time', relation: 'similar_to', pattern: 'add time as a dimension of the state' },
];

const CODE = `import heapq

def min_transport_time(n, everyone_mask, cost_fn):
    start = (0, everyone_mask, 0)        # (time, people at camp, boat side)
    best = {(everyone_mask, 0): 0}
    heap = [start]
    while heap:
        t, camp, side = heapq.heappop(heap)
        if best.get((camp, side)) != t:
            continue                     # a faster route was already settled
        if camp == 0:
            return t                     # nobody left at camp
        for group in trips(camp, side, n):   # every legal group for this crossing
            nt = t + cost_fn(group, side)
            nxt = (group_remaining(camp, group, side), 1 - side)
            if nt < best.get(nxt, float("inf")):
                best[nxt] = nt
                heapq.heappush(heap, (nt, nxt[0], nxt[1]))
    return -1
`;

export const template = {
  category: 'Graph Search',
  pattern: 'Dijkstra over a state space',
  templateName: 'timed-state-dijkstra',
  title: 'Minimum time to transport everyone',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Group size', text: 'Change the group limit in the trip generator, not the search itself.' },
    { name: 'Trip cost', text: 'Replace the cost function when a crossing depends on who travels or the direction.' },
  ],
  patterns: [
    { name: 'State as a bitmask', text: 'Encode who is on each side as bits so each state is a single key.' },
    { name: 'Stale entries', text: 'Skip a popped state when a shorter time for it has already been recorded.' },
  ],
};
