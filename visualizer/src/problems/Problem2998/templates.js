// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const CODE = `queue = deque([(x, 0)])
seen = {x}
while queue:
    v, steps = queue.popleft()
    if v == y: return steps
    moves = [v - 1, v + 1]
    if v % 5 == 0: moves.append(v // 5)
    if v % 11 == 0: moves.append(v // 11)
    for nxt in moves:
        if 0 < nxt <= LIMIT and nxt not in seen:
            seen.add(nxt); queue.append((nxt, steps + 1))
`;

export const template = {
  category: 'Graph',
  pattern: 'Breadth-first search over steps',
  templateName: 'bfs-operation-steps',
  title: 'Minimum Number of Operations to Make X and Y Equal',
  similarProblems: [
    { number: 397, title: "Integer Replacement", relation: "similar_to", pattern: "shortest sequence of operations" },
    { number: 752, title: "Open the Lock", relation: "similar_to", pattern: "breadth-first search over states" },
  ],
  code: CODE,
  commonChanges: [
    { name: "Step set", text: "Change the allowed moves to change the answer." },
    { name: "Limit", text: "Bound the values to keep the search finite." },
    { name: "Equal start", text: "Zero steps when x already equals y." },
  ],
  patterns: [
    { name: "Shortest moves", text: "Breadth-first search finds the fewest steps." },
    { name: "Seen set", text: "Each value is visited once." },
    { name: "Bounded range", text: "Limits stop the search from wandering." },
  ],
};
