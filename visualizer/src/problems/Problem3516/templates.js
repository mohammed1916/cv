// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a comparison of two distances to a target point, with a tie result.

const SIMILAR = [
  { number: 2769, title: 'Find the Maximum Achievable Number', relation: 'similar_to', pattern: 'a direct formula from two values' },
  { number: 1447, title: 'Simplified Fractions', relation: 'similar_to', pattern: 'compare two quantities and report the result' },
];

const CODE = `def find_closest(x, y, z):
    # both move at the same speed toward z
    da = abs(x - z)
    db = abs(y - z)
    if da == db:
        return 0
    return 1 if da < db else 2
`;

export const template = {
  category: 'Math',
  pattern: 'Compare two distances',
  templateName: 'compare-distances',
  title: 'Which of two walkers reaches a point first',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Speed', text: 'Change the comparison when the two walkers have different speeds.' },
    { name: 'Tie output', text: 'Change the tie value when a tie should report another result.' },
    { name: 'Direction', text: 'Use signed distances when a walker can overshoot.' },
  ],
  patterns: [
    { name: 'Distance first', text: 'The answer depends only on the distance to the target.' },
    { name: 'Tie case', text: 'Equal distances are handled before the strict comparison.' },
  ],
};
