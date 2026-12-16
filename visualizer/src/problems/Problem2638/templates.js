// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a counting DP over sorted values: count sets where no two chosen values differ by k.

const CODE = `from collections import Counter

def count_k_free(nums, k):
    freq = Counter(nums)
    ways = 1                    # the empty subset
    for x in sorted(freq):
        if x - k in freq:
            continue            # chains of values spaced k apart are handled below
        chain = [freq[x]]
        y = x + k
        while y in freq:
            chain.append(freq[y])
            y += k
        # a chain of counts: each value taken or not, with no two neighbours both taken
        a, b = 1, 1
        for c in chain:
            a, b = b, b + ((2 ** c) - 1) * a
        ways *= b
    return ways - 1
`;

const SIMILAR = [
  { number: 198, title: 'House Robber', relation: 'similar_to', pattern: 'take or skip along a chain with no two neighbours' },
  { number: 740, title: 'Delete and Earn', relation: 'similar_to', pattern: 'values grouped into chains where neighbours conflict' },
];

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Counting independent chains',
  templateName: 'chain-count-dp',
  title: 'Count the number of k-free subsets',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Gap', text: 'Change k; chains are built from values that differ by k.' },
    { name: 'Empty set', text: 'Subtract the empty subset from the final product.' },
  ],
  patterns: [
    { name: 'Chains by residue', text: 'Values that differ by k form independent chains.' },
    { name: 'Chain DP', text: 'Count valid picks along each chain with a two-state recurrence.' },
  ],
};
