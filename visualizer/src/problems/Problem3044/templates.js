// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 204, title: "Count Primes", relation: "similar_to", pattern: "a sieve marks primes up to a limit" },
  { number: 347, title: "Top K Frequent Elements", relation: "general_pattern", pattern: "count frequencies and pick the best" },
];

const CODE = "def most_frequent_prime(grid):\n    counts = Counter()\n    for line in lines_through_each_cell(grid):\n        for number in line_numbers(line):\n            if is_prime(number):\n                counts[number] += 1\n    best = max(counts.values(), default=0)\n    return max((p for p in counts if counts[p] == best), default=-1)\n";

export const template = {
  category: "Number Theory",
  pattern: "Count primes along lines of a grid",
  templateName: "prime-line-count",
  title: "Most Frequent Prime",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Lines", text: "Eight directions give the lines through a cell." },
    { name: "Prime test", text: "Only prime numbers count." },
    { name: "Tie", text: "The largest prime wins a tie." },
  ],
  patterns: [
    { name: "Enumerate directions", text: "Walk each direction from each cell." },
    { name: "Frequency map", text: "Count each prime value." },
    { name: "Tie-break", text: "A tie is decided by the value." },
  ],
};
