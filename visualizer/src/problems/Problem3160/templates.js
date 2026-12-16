// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the colour count map: keep a count per colour and track how many distinct colours are present.

const SIMILAR = [
  { number: 1, title: 'Two Sum', relation: 'similar_to', pattern: 'a hash map answers lookups as the array is scanned' },
];

const CODE = `def distinct_colors(limit, queries):
    ball_color = {}
    color_count = {}
    out = []
    for ball, color in queries:
        old = ball_color.get(ball)
        if old is not None:
            color_count[old] -= 1
            if color_count[old] == 0:
                del color_count[old]
        ball_color[ball] = color
        color_count[color] = color_count.get(color, 0) + 1
        out.append(len(color_count))
    return out
`;

export const template = {
  category: 'Hashing',
  pattern: 'Map and counts with updates',
  templateName: 'map-count-updates',
  title: 'Number of distinct colors among the balls',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Output', text: 'Report the count after each query or only at the end, depending on the statement.' },
    { name: 'Update', text: 'Change the removal step when an item can be deleted instead of recoloured.' },
  ],
  patterns: [
    { name: 'Two maps', text: 'One map tracks each item, the other tracks the counts of each value.' },
    { name: 'Remove before add', text: 'Undo the old value before adding the new one to keep counts right.' },
  ],
};
