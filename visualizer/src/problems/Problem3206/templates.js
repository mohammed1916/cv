// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 3208, title: "Alternating Groups II", relation: "similar_to", pattern: "same alternating idea over a longer window" },
  { number: 3101, title: "Count Alternating Subarrays", relation: "similar_to", pattern: "count runs where neighbours alternate" },
];

const CODE = `def count_alternating_groups(colors):
    n = len(colors)
    count = 0
    for i in range(n):
        left = colors[(i - 1) % n]          # circular neighbours
        mid = colors[i]
        right = colors[(i + 1) % n]
        if left != mid and mid != right:
            count += 1
    return count
`;

export const template = {
  category: 'Arrays',
  pattern: 'Circular neighbours',
  templateName: 'circular-neighbour-check',
  title: "Alternating Groups I",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Group length", text: "Check a longer window and use a run counter, as in the next folder." },
    { name: "Circle wrap", text: "Use modulo indexing so the first and last tiles neighbour each other." },
    { name: "Colour test", text: "Change what counts as alternating when more than two colours exist." },
  ],
  patterns: [
    { name: "Three in a row", text: "A group is a tile whose two neighbours both differ from it." },
    { name: "Circular indexing", text: "Index with modulo n so every tile has a left and right neighbour." },
  ],
};
