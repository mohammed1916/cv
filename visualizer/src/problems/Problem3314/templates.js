// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a per-value bit search: for each prime-like value, find the smallest x whose OR with x+1 gives the value.

export const template = {
  category: 'Bit Manipulation',
  pattern: 'Smallest value with a bit pattern',
  templateName: 'smallest-bit-pattern',
  title: 'Construct the minimum bitwise array I',
  similarProblems: [
    { number: 2220, title: 'Minimum Bit Flips to Convert Number', relation: 'similar_to', pattern: 'compare bits of two values' },
    { number: 1009, title: 'Complement of Base 10 Integer', relation: 'similar_to', pattern: 'work on the binary digits of a number' },
  ],
  code: `def min_bitwise_array(nums):
    answer = []
    for v in nums:
        # try each candidate x and keep the smallest with x | (x + 1) == v
        found = -1
        for x in range(v):
            if (x | (x + 1)) == v:
                found = x
                break
        answer.append(found)
    return answer
`,
  commonChanges: [
    { name: 'Target relation', text: 'Change the bit relation in the test; the smallest-candidate search stays.' },
  ],
  patterns: [
    { name: 'Smallest candidate', text: 'Test candidates from the smallest upward and stop at the first fit.' },
  ],
};
