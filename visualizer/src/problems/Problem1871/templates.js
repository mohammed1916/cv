// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Template focus: Reachable window.

const SIMILAR = [
  { number: 1696, title: "Jump Game VI", relation: 'similar_to', pattern: "window of previous states" },
  { number: 1306, title: "Jump Game III", relation: 'similar_to', pattern: "reachability along an array" },
];

const CODE = `def can_reach(s, min_jump, max_jump):
    n = len(s)
    reach = [False] * n
    reach[0] = True
    window = 0
    for i in range(1, n):
        if i - min_jump >= 0 and reach[i - min_jump]:
            window += 1
        if i - max_jump - 1 >= 0 and reach[i - max_jump - 1]:
            window -= 1
        reach[i] = window > 0 and s[i] == '0'
    return reach[-1]
`;

export const template = {
  category: "Sliding Window",
  pattern: "Reachable window",
  templateName: 'problem1871-main',
  title: "Jump Game VII",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Condition", text: "Window bounds change." },
    { name: "Structure", text: "BFS gives the same answer." },
  ],
  patterns: [
    { name: "Window count", text: "Count reachable cells in range." },
    { name: "Difference array", text: "Alternative form." },
  ],
};
