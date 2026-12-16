// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a cut check with one allowed change: try each straight cut, then test if one cell fixes the balance.

const SIMILAR = [
  { number: 3546, title: 'Equal Sum Grid Partition I', relation: 'variation_of', pattern: 'a straight cut with equal sums' },
  { number: 200, title: 'Number of Islands', relation: 'similar_to', pattern: 'connected cells on a grid' },
];

const CODE = `def connected(cells):
    # cells: set of (r, c); true when they form one group under up, down, left and right moves
    if not cells:
        return True
    start = next(iter(cells))
    seen = {start}
    stack = [start]
    while stack:
        r, c = stack.pop()
        for nr, nc in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
            if (nr, nc) in cells and (nr, nc) not in seen:
                seen.add((nr, nc))
                stack.append((nr, nc))
    return len(seen) == len(cells)
`;

export const template = {
  category: 'Graph',
  pattern: 'Connectivity after one change',
  templateName: 'cut-with-one-change',
  title: 'Equal-sum cut with one discounted cell',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Discount', text: 'Change the discount rule when the changed cell counts differently.' },
    { name: 'Connectivity', text: 'Change the neighbour moves when diagonal moves count.' },
    { name: 'Cut count', text: 'Try each cut position in both directions.' },
  ],
  patterns: [
    { name: 'Try each cut', text: 'Each straight cut is checked, which keeps the search small.' },
    { name: 'Connected check', text: 'A flood fill from one cell confirms the section is still connected.' },
  ],
};
