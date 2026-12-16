// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a state DP over (alternating sum, product) where products above the limit are capped.

const SIMILAR = [
  { number: 152, title: 'Maximum Product Subarray', relation: 'similar_to', pattern: 'track products with a cap on the value' },
  { number: 494, title: 'Target Sum', relation: 'similar_to', pattern: 'DP over running sums with a target' },
];

const CODE = `def max_product_alternating(nums, k, limit):
    # state: alternating sum -> best product seen, with sign alternating along the chosen subsequence
    states = {(0, 0): 1}           # (alt_sum, parity) -> best product, parity 0 is next plus
    for x in nums:
        nxt = dict(states)
        for (alt, parity), prod in states.items():
            sign = 1 if parity == 0 else -1
            new_alt = alt + sign * x
            new_prod = min(limit + 1, prod * x)
            key = (new_alt, 1 - parity)
            if key not in nxt or nxt[key] < new_prod:
                nxt[key] = new_prod
        states = nxt
    return max((p for (a, _), p in states.items() if a == k and p <= limit), default=-1)
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Capped product by alternating sum',
  templateName: 'capped-product-alternating',
  title: 'Largest product with a fixed alternating sum',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Target', text: 'Change the target sum when the required value differs.' },
    { name: 'Cap', text: 'Change the cap when the product limit differs.' },
    { name: 'Zero', text: 'Handle zero separately, since it can bring a capped product back down.' },
  ],
  patterns: [
    { name: 'Capped state', text: 'Values above the limit are stored as one value that can still change with a zero.' },
    { name: 'Alternating state', text: 'The parity of the next sign is part of the state.' },
  ],
};
