// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a two-cut check: sort the rectangle edges and test whether two cuts separate the grid into three sections.

export const template = {
  category: 'Geometry',
  pattern: 'Sorted cut positions',
  templateName: 'sorted-cut-check',
  title: 'Check if grid can be cut into sections',
  similarProblems: [
    { number: 56, title: 'Merge Intervals', relation: 'similar_to', pattern: 'sort intervals and check for gaps' },
    { number: 435, title: 'Non-overlapping Intervals', relation: 'similar_to', pattern: 'sort intervals then sweep' },
  ],
  code: `def can_cut_three(rectangles, axis):
    # sort by the start on one axis and count how many separate cuts exist
    spans = sorted((r[axis], r[axis + 2]) for r in rectangles)
    cuts = 0
    reach = spans[0][1]
    for start, end in spans[1:]:
        if start >= reach:
            cuts += 1
        reach = max(reach, end)
    return cuts >= 2
`,
  commonChanges: [
    { name: 'Axis', text: 'Run the same sweep on the other axis to test horizontal cuts.' },
  ],
  patterns: [
    { name: 'Gap sweep', text: 'A gap between sorted intervals is a valid cut.' },
  ],
};
