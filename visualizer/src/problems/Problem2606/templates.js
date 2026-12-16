// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is Kadane with a custom value per letter: keep a running best that restarts when it drops below zero.

const SIMILAR = [
  { number: 53, title: 'Maximum Subarray', relation: 'variation_of', pattern: 'running best that restarts when it turns negative' },
  { number: 918, title: 'Maximum Sum Circular Subarray', relation: 'similar_to', pattern: 'Kadane-style running best with a reset rule' },
];

const CODE = `def max_custom_cost(s, chars, vals):
    custom = dict(zip(chars, vals))
    best_ending = 0
    best = 0
    for ch in s:
        value = custom.get(ch, ord(ch) - ord("a") + 1)   # the letter's position if not custom
        best_ending = max(0, best_ending + value)          # restart if the run went negative
        best = max(best, best_ending)
    return best
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Kadane with a value lookup',
  templateName: 'kadane-with-value-map',
  title: 'Best substring when each letter has a custom value',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Default values', text: 'Change the fallback value for letters that have no custom value.' },
    { name: 'Empty answer', text: 'Keep the zero floor when the empty substring is allowed; drop it when it is not.' },
    { name: 'Minimum', text: 'For the least cost, flip the signs and reuse the same loop.' },
  ],
  patterns: [
    { name: 'Running best ending here', text: 'Each position keeps the best value of a run that ends at it.' },
    { name: 'Restart on a loss', text: 'A run that has dropped below zero is worse than starting fresh.' },
    { name: 'Lookup per letter', text: 'A map gives each letter its value in constant time.' },
  ],
};
