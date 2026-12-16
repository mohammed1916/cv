// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template sorts boxes and sizes, then for each supplier uses prefix sums and binary search to find the cheapest box fit.

const SIMILAR = [
  { number: 1011, title: 'Capacity To Ship Packages Within D Days', relation: 'similar_to', pattern: 'binary search with a fit check' },
  { number: 881, title: 'Boats to Save People', relation: 'similar_to', pattern: 'sorting then a greedy pairing' },
];

const CODE = `from bisect import bisect_right
from itertools import accumulate

def min_wasted_space(packages, boxes):
    packages = sorted(packages)
    prefix = [0] + list(accumulate(packages))
    best = None
    for supplier in boxes:
        supplier = sorted(supplier)
        if supplier[-1] < packages[-1]:
            continue
        waste, start = 0, 0
        for size in supplier:
            end = bisect_right(packages, size, start)
            waste += size * (end - start) - (prefix[end] - prefix[start])
            start = end
        best = waste if best is None else min(best, waste)
    return -1 if best is None else best % (10**9 + 7)
`;

export const template = {
  category: 'Sorting',
  pattern: 'Sorted packages with prefix sums',
  templateName: 'sorted-prefix-fit-cost',
  title: 'Minimum wasted space when packing into box sizes',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Cost', text: 'Change the waste formula when the cost is not the gap size.' },
    { name: 'Infeasible', text: 'Return -1 when no supplier can hold the largest package.' },
    { name: 'Modulus', text: 'Apply the modulus only to the final answer.' },
  ],
  patterns: [
    { name: 'Sort then sweep', text: 'Sorted sizes let each box take a contiguous run of packages.' },
    { name: 'Prefix sums', text: 'A run total comes from a single subtraction of prefix sums.' },
  ],
};
