// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template finds the next permutation k-1 times, each time swapping as few adjacent digits as possible.

const SIMILAR = [
  { number: 31, title: 'Next Permutation', relation: 'variation_of', pattern: 'find the pivot, swap, then reverse the suffix' },
  { number: 60, title: 'Permutation Sequence', relation: 'similar_to', pattern: 'count permutations to pick the k-th one' },
];

const CODE = `def min_adjacent_swaps(num, k):
    digits = list(num)
    target = list(num)
    for _ in range(k):
        # next permutation of the target string
        i = len(target) - 2
        while i >= 0 and target[i] >= target[i + 1]:
            i -= 1
        j = len(target) - 1
        while target[j] <= target[i]:
            j -= 1
        target[i], target[j] = target[j], target[i]
        target[i + 1:] = reversed(target[i + 1:])
    # count adjacent swaps that turn num into target
    swaps = 0
    cur = digits[:]
    for i in range(len(cur)):
        j = i
        while cur[j] != target[i]:
            j += 1
        while j > i:
            cur[j], cur[j - 1] = cur[j - 1], cur[j]
            j -= 1
            swaps += 1
    return swaps
`;

export const template = {
  category: 'Greedy',
  pattern: 'Next permutation then count swaps',
  templateName: 'next-permutation-swap-count',
  title: 'Minimum adjacent swaps to reach the k-th permutation',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Rank k', text: 'Change the number of next-permutation steps; the rest of the code is unchanged.' },
    { name: 'Digit set', text: 'Use the same routine for other alphabets, keeping the sort order.' },
    { name: 'Cost', text: 'Change the cost function when a swap of non-adjacent items is allowed.' },
  ],
  patterns: [
    { name: 'Next permutation', text: 'The lexicographic successor is found by one pivot and one swap.' },
    { name: 'Greedy bring-to-front', text: 'Move each needed digit to its position with adjacent swaps only.' },
  ],
};
