// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
const CODE = `from math import gcd
from functools import reduce

def min_deletions(nums, nums_divide):
    g = reduce(gcd, nums_divide)       # a value divides everything iff it divides g
    deletions = 0
    for value in sorted(nums):
        if g % value == 0:             # the smallest value that divides g is the answer
            return deletions
        deletions += 1
    return -1
`;

export const template = {
  category: 'Number Theory',
  pattern: 'Reduce with gcd, then scan sorted values',
  templateName: 'gcd-then-scan-sorted',
  title: 'Fewest removals so the smallest value divides a target',
  similarProblems: [
    { number: 1979, title: "Find Greatest Common Divisor of Array", relation: "similar_to", pattern: "reduce a list with gcd" },
    { number: 1071, title: "Greatest Common Divisor of Strings", relation: "similar_to", pattern: "gcd as the unit that divides everything" },
  ],
  code: CODE,
  commonChanges: [
    { name: "Already divisible", text: "If the smallest number already divides, no deletions are needed." },
    { name: "Impossible case", text: "If no number divides the gcd, report minus one." },
  ],
  patterns: [
    { name: "Gcd of targets", text: "Fold all target numbers into one gcd." },
    { name: "Smallest divisor", text: "The first sorted value that divides the gcd decides how many are removed." },
  ],
};
