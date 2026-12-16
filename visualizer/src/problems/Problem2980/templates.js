// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const CODE = `def has_trailing_zero_or(nums):
    even_count = 0
    for v in nums:
        if v % 2 == 0:
            even_count += 1
        if even_count >= 2:
            return True                     # two even values share a zero bit at the bottom
    return False
`;

export const template = {
  category: 'Bit Manipulation',
  pattern: 'Early exit on a count',
  templateName: 'count-with-early-exit',
  title: 'Does an OR of some values end in a zero bit',
  similarProblems: [
    { number: 191, title: "Number of 1 Bits", relation: "prerequisite", pattern: "bit tests on single numbers" },
    { number: 1318, title: "Minimum Flips to Make a OR b Equal to c", relation: "similar_to", pattern: "reason about bits of an OR" },
  ],
  code: CODE,
  commonChanges: [
    { name: "Required count", text: "Change the threshold for other counts of matching values." },
    { name: "Bit position", text: "Check the second bit instead of the lowest bit for a different test." },
    { name: "Small input", text: "With two values, the answer is the same parity test on the pair." },
  ],
  patterns: [
    { name: "Two evens are enough", text: "Choosing two even values gives an OR with a zero lowest bit." },
    { name: "Exit once decided", text: "The loop returns at the first proof." },
    { name: "Parity by remainder", text: "The remainder by two says whether the lowest bit is zero." },
  ],
};
