// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the breadth-first generation method: expand one generation at a time until the target appears.

const SIMILAR = [
  { number: 127, title: 'Word Ladder', relation: 'similar_to', pattern: 'breadth-first layers of reachable states' },
  { number: 752, title: 'Open the Lock', relation: 'similar_to', pattern: 'shortest number of moves from a start state' },
];

const CODE = `from collections import deque

def min_generations(start_items, target, combine):
    pool = set(start_items)
    if target in pool:
        return 0
    frontier = list(pool)
    gen = 0
    while frontier:
        gen += 1
        new = []
        for a in list(pool):
            for b in frontier:
                for c in combine(a, b):
                    if c not in pool:
                        pool.add(c)
                        new.append(c)
        if target in pool:
            return gen
        frontier = new
    return -1
`;

export const template = {
  category: 'Graphs',
  pattern: 'Generation by generation',
  templateName: 'generation-bfs',
  title: 'Earliest generation that reaches a target',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Combine rule', text: 'Change how two existing items produce new ones.' },
    { name: 'Stop test', text: 'Return as soon as the target is in the new layer.' },
    { name: 'Unreachable', text: 'Return a sentinel when no new items appear.' },
  ],
  patterns: [
    { name: 'Layer by layer', text: 'Only the newest items need to be combined again.' },
    { name: 'Seen set', text: 'Track every item once so the search terminates.' },
    { name: 'Early exit', text: 'Stop when the target first appears.' },
  ],
};
