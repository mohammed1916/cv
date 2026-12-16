// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is prefix XOR: a subarray's XOR is the XOR of two prefixes, so each end counts earlier starts that qualify.

const SIMILAR = [
  { number: 1310, title: 'XOR Queries of a Subarray', relation: 'similar_to', pattern: 'prefix XOR turns a subarray into two prefix values' },
  { number: 560, title: 'Subarray Sum Equals K', relation: 'similar_to', pattern: 'prefix values let each end look back at earlier starts' },
];

const CODE = `def count_xor_at_least_k(nums, k):
    prefix = [0]
    for x in nums:
        prefix.append(prefix[-1] ^ x)
    count = 0
    for j in range(1, len(prefix)):      # each subarray end
        for i in range(j):               # each start before it
            if prefix[i] ^ prefix[j] >= k:
                count += 1
    return count
`;

export const template = {
  category: 'Bit Manipulation',
  pattern: 'Prefix XOR with a pair count',
  templateName: 'prefix-xor-pairs',
  title: 'Subarrays with XOR at least K',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Threshold', text: 'Change the comparison for at most K, or for exactly K.' },
    { name: 'Faster count', text: 'A binary trie of earlier prefixes can count the qualifying starts without the inner loop.' },
  ],
  patterns: [
    { name: 'Prefix pairs', text: 'A subarray is two prefix values, so pairs of prefixes cover every subarray.' },
    { name: 'Count per end', text: 'Each end adds the number of earlier starts that pass the test.' },
  ],
};
