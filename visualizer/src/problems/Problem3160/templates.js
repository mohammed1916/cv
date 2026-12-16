// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 2349, title: "Design a Number Container System", relation: "similar_to", pattern: "one map for the current value, one for the reverse lookup" },
  { number: 1941, title: "Check if All Characters Have Equal Number of Occurrences", relation: "similar_to", pattern: "counts of values kept in a map" },
  { number: 2013, title: "Detect Squares", relation: "similar_to", pattern: "a counter map updated as items arrive" },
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
    { name: "Output", text: "Report the distinct count after each query or only at the end, as the statement says." },
    { name: "Delete", text: "Add a delete operation by removing the ball and decrementing its colour count." },
    { name: "Colour reuse", text: "Remove a colour from the map when its count reaches zero so the size stays accurate." },
  ],
  patterns: [
    { name: "Two maps", text: "One map gives each ball its colour, the other counts balls per colour." },
    { name: "Undo then add", text: "Remove the old colour before adding the new one so the count stays right." },
    { name: "Size is the answer", text: "The number of keys in the colour map is the distinct count." },
  ],
};
