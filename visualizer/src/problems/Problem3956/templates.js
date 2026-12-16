// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the layered DP over segments: best sum using j chosen segments, updated across the array.

const SIMILAR = [
  { number: 53, title: 'Maximum Subarray', relation: 'similar_to', pattern: 'best running sum over a subarray' },
  { number: 1031, title: 'Maximum Sum of Two Non-Overlapping Subarrays', relation: 'similar_to', pattern: 'best non-overlapping subarray sums' },
];

const CODE = `def max_sum_m_subarrays(nums, m, l, r):
    n = len(nums)
    NEG = float("-inf")
    # best[j] = best total using j chosen subarrays, ending at or before the current index
    best = [0] + [NEG] * m
    for end in range(n):
        for length in range(l, r + 1):
            start = end - length + 1
            if start < 0:
                break
            seg = sum(nums[start:end + 1])
            for j in range(m, 0, -1):
                if best[j - 1] > NEG:
                    best[j] = max(best[j], best[j - 1] + seg)
    return max(best[1:])
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Choose m segments',
  templateName: 'segment-layers',
  title: 'Maximum sum of m non-overlapping subarrays',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Segment length', text: 'Change the allowed length range l to r.' },
    { name: 'Count', text: 'Change m to the required number of segments.' },
    { name: 'Overlap', text: 'Allow overlap by changing the transition from the previous segment.' },
  ],
  patterns: [
    { name: 'Count layers', text: 'Each layer adds one more chosen segment.' },
    { name: 'Reverse layer loop', text: 'Update higher counts first so a segment is used once.' },
    { name: 'Sentinel', text: 'Mark impossible counts with negative infinity.' },
  ],
};
