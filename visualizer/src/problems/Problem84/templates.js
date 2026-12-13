// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the monotonic stack sweep: keep bars whose left edge can still grow, and measure a bar when a shorter one closes it.

const SIMILAR = [
  { number: 85, title: 'Maximal Rectangle', relation: 'variation_of', pattern: 'build a histogram row by row, then run the same stack sweep on each row' },
  { number: 42, title: 'Trapping Rain Water', relation: 'similar_to', pattern: 'a stack of bars is popped when a taller bar closes the gap, just like measuring a rectangle' },
  { number: 739, title: 'Daily Temperatures', relation: 'similar_to', pattern: 'a monotonic stack holds indices waiting for a later value that resolves them' },
];

const CODE = `def largest_rectangle_area(heights):
    stack = []  # pairs of (start index, height), heights increasing from bottom to top
    best = 0
    for i, h in enumerate(heights):
        start = i
        while stack and stack[-1][1] > h:
            top_start, top_h = stack.pop()
            best = max(best, top_h * (i - top_start))
            start = top_start
        stack.append((start, h))
    n = len(heights)
    for top_start, top_h in stack:
        best = max(best, top_h * (n - top_start))
    return best
`;

export const template = {
  category: 'Stack',
  pattern: 'Monotonic stack sweep with pop-and-measure',
  templateName: 'monotonic-stack-span',
  title: 'Largest rectangle in histogram',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Comparison direction', text: 'Pop when the stack top is shorter instead of taller to measure spans that extend to the left instead of the right.' },
    { name: 'Measured quantity', text: 'Replace the area formula with a count, a sum of values, or a distance; the pop step still closes a span at the current index.' },
    { name: 'Sentinel bar', text: 'Append a zero height at the end so the final flush happens inside the main loop and the trailing pass can be removed.' },
  ],
  patterns: [
    { name: 'Keep only reachable starts', text: 'Each stack entry records the leftmost index its bar can extend back to, so no bar is revisited.' },
    { name: 'Measure on pop', text: 'A bar is finished the moment a shorter bar appears, because its width is then known exactly.' },
    { name: 'Flush at the end', text: 'Whatever remains on the stack reaches the right edge, so one final pass measures those bars.' },
  ],
};
