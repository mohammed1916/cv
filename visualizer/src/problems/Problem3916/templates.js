// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the layered-count method: track how many ways end at each value, then step once per position.

const SIMILAR = [
  { number: 1269, title: 'Number of Ways to Stay in the Same Place After Some Steps', relation: 'similar_to', pattern: 'count ways per state, one layer per step' },
  { number: 62, title: 'Unique Paths', relation: 'similar_to', pattern: 'each cell is the sum of the cells before it' },
];

const CODE = `def count_zigzag(n, values):
    # ways[v] = arrays ending at value v with the last step going up
    up = [1] * values
    down = [1] * values
    for _ in range(n - 1):
        new_up = [0] * values
        new_down = [0] * values
        for v in range(values):
            new_up[v] = sum(down[u] for u in range(v))
            new_down[v] = sum(up[u] for u in range(v + 1, values))
        up, down = new_up, new_down
    return (sum(up) + sum(down)) % 1000000007
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Layered counts over values',
  templateName: 'zigzag-layer-count',
  title: 'Count zigzag arrays over a value range',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Direction rule', text: 'Swap which side is summed to change which steps are allowed.' },
    { name: 'Value range', text: 'Index the layers by value offset when the range is shifted.' },
    { name: 'Modulus', text: 'Reduce each layer modulo the constant as you go.' },
  ],
  patterns: [
    { name: 'One layer per position', text: 'Each new position only depends on the previous layer, so keep two layers.' },
    { name: 'Split by last direction', text: 'Track up-ending and down-ending counts separately.' },
    { name: 'Prefix sums', text: 'The inner sums can be replaced by prefix sums to speed up the loop.' },
  ],
};
