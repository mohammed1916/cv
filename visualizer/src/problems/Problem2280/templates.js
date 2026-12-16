// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
const CODE = `points.sort()
lines = 1 if len(points) > 1 else 0
for i in range(2, len(points)):
    if slope_differs(points[i - 2], points[i - 1], points[i]):   # cross product test
        lines += 1
return lines
`;

export const template = {
  category: 'Greedy',
  pattern: 'Count slope changes after sorting',
  templateName: 'slope-change-count',
  title: 'Minimum Lines to Represent a Line Chart',
  similarProblems: [
    { number: 1232, title: "Check If It Is a Straight Line", relation: "similar_to", pattern: "compare slopes with cross multiplication" },
    { number: 149, title: "Max Points on a Line", relation: "similar_to", pattern: "group points by the line they lie on" },
  ],
  code: CODE,
  commonChanges: [
    { name: "Avoid division", text: "Compare slopes with cross products so vertical gaps and rounding never matter." },
    { name: "Duplicate days", text: "If days can repeat, handle the vertical case before comparing slopes." },
  ],
  patterns: [
    { name: "Sort by day", text: "Points must be ordered before consecutive segments are compared." },
    { name: "Count slope breaks", text: "Each change between consecutive segment slopes starts a new line, so the answer is the number of breaks plus one." },
  ],
};
