// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template counts by bit count: each popcount value is a class, and the class's depth is found once per class.

const SIMILAR = [
  { number: 191, title: 'Number of 1 Bits', relation: 'similar_to', pattern: 'the count of set bits is the first step of many bit rules' },
  { number: 762, title: 'Prime Number of Set Bits in Binary Representation', relation: 'similar_to', pattern: 'group numbers by their set-bit count, then test each group' },
];

const CODE = `from math import comb

def depth(x):
    steps = 0
    while x > 1:
        x = bin(x).count("1")            # replace by the popcount
        steps += 1
    return steps

def count_with_depth(n, k):
    if k == 0:
        return 1 if n >= 1 else 0
    total = 0
    width = n.bit_length()
    for c in range(1, width + 1):        # c = set-bit count of the number
        if depth(c) != k - 1:
            continue
        total += count_with_popcount(n, c)
    return total

def count_with_popcount(n, c):
    # numbers in [1, n] with exactly c set bits
    total, ones = 0, 0
    for i in range(n.bit_length() - 1, -1, -1):
        if n >> i & 1:
            total += comb(i, c - ones)
            ones += 1
    return total + (1 if n.bit_count() == c else 0)
`;

export const template = {
  category: 'Bit Manipulation',
  pattern: 'Count by popcount class',
  templateName: 'popcount-class-count',
  title: 'Count integers with popcount-depth equal to k',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Depth rule', text: 'Change the depth function when the chain of operations differs.' },
    { name: 'Range', text: 'Change the upper bound, or count from a lower bound by subtracting two prefix counts.' },
  ],
  patterns: [
    { name: 'Class by count', text: 'Numbers that share a set-bit count share their depth, so each class is counted once.' },
    { name: 'Binomial counting', text: 'Choosing bit positions below a fixed prefix gives a combination count.' },
  ],
};
