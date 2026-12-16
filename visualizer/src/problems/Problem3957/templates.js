// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the layered DP over segments with prefix sums: best sum using j chosen segments.

const SIMILAR = [
  { number: 53, title: 'Maximum Subarray', relation: 'similar_to', pattern: 'best running sum over a subarray' },
  { number: 1031, title: 'Maximum Sum of Two Non-Overlapping Subarrays', relation: 'similar_to', pattern: 'best non-overlapping subarray sums' },
];

const CODE = `def max_sum_m_subarrays(nums, m, l, r):
    n = len(nums)
    prefix = [0]
    for x in nums:
        prefix.append(prefix[-1] + x)
    NEG = float("-inf")
    best = [0] + [NEG] * m
    for end in range(1, n + 1):
        for length in range(l, r + 1):
            start = end - length
            if start < 0:
                break
            seg = prefix[end] - prefix[start]
            for j in range(m, 0, -1):
                if best[j - 1] > NEG:
                    best[j] = max(best[j], best[j - 1] + seg)
    return max(best[1:])
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Choose m segments with prefix sums',
  templateName: 'segment-layers-prefix',
  title: 'Maximum sum of m non-overlapping subarrays II',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Segment length', text: 'Change the allowed length range l to r.' },
    { name: 'Count', text: 'Change m to the required number of segments.' },
    { name: 'Segment sum', text: 'Read each segment sum from the prefix array in constant time.' },
  ],
  patterns: [
    { name: 'Prefix sums', text: 'Prefix differences give any segment sum at once.' },
    { name: 'Count layers', text: 'Each layer adds one more chosen segment.' },
    { name: 'Reverse layer loop', text: 'Update higher counts first so a segment is used once.' },
  ],
};
