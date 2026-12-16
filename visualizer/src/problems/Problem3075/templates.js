// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are nearby problems that use the same kind of method; changes show how the method moves when the rule moves.
const CODE = `def max_happiness(happiness, k):
    values = sorted(happiness, reverse=True)
    total = 0
    for i in range(k):
        total += max(values[i] - i, 0)   # each pick loses one per turn already passed
    return total
`;

export const template = {
  category: 'Greedy',
  pattern: 'Sorted values with a position penalty',
  templateName: 'sorted-penalty-greedy',
  title: 'Maximize happiness of selected children',
  similarProblems: [
    { number: 1710, title: 'Maximum Units on a Truck', relation: 'similar_to', pattern: 'sort values and take the best first' },
    { number: 1561, title: 'Maximum Number of Coins You Can Get', relation: 'similar_to', pattern: 'sort then pick from a pattern of positions' },
  ],
  code: CODE,
  commonChanges: [
    { name: 'Penalty size', text: 'A larger penalty per turn changes when values reach zero.' },
    { name: 'Floor at zero', text: 'Without a floor, values may go negative, so stop once they do.' },
  ],
  patterns: [
    { name: 'Sort descending', text: 'Take the highest happiness first.' },
    { name: 'Subtract the turn', text: 'The i-th pick loses i points, never below zero.' },
  ],
};
