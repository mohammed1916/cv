// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const CODE = `def count_divisible_triplet_sums(nums, d):
    n = len(nums)
    # sums of three values are divisible by d when remainders sum to 0 mod d
    rem = [v % d for v in nums]
    count = 0
    for i in range(n):
        for j in range(i + 1, n):
            for k in range(j + 1, n):
                if (rem[i] + rem[j] + rem[k]) % d == 0:
                    count += 1
    return count
`;

export const template = {
  category: 'Modular Arithmetic',
  pattern: 'Count by remainder',
  templateName: 'remainder-triplet-count',
  title: 'Number of divisible triplet sums',
  similarProblems: [
    { number: 923, title: "3Sum With Multiplicity", relation: "similar_to", pattern: "count triples with a sum rule" },
    { number: 1262, title: "Greatest Sum Divisible by Three", relation: "similar_to", pattern: "track sums by remainder" },
  ],
  code: CODE,
  commonChanges: [
    { name: "Tuple size", text: "Change the number of nested indices when the question uses pairs or quadruples." },
    { name: "Divisor", text: "Change the modulus value to the divisor in the question." },
  ],
  patterns: [
    { name: "Remainder table", text: "Store counts of each remainder and combine them rather than the values." },
    { name: "Ordered indices", text: "Use increasing indices so each triple is counted once." },
    { name: "Order of indices", text: "Count index triples, so equal values at different positions count separately." },
  ],
};
