// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Score each divisor by how many numbers it divides, keep the highest score, and break ties toward the smaller divisor.

const SIMILAR = [
  { number: 1046, title: "Last Stone Weight", relation: "general_pattern", pattern: "score items against a rule" },
  { number: 1, title: "Two Sum", relation: "general_pattern", pattern: "scan candidates against stored values" },
  { number: 2180, title: "Count Integers With Even Digit Sum", relation: "general_pattern", pattern: "count by a rule" },
];

const CODE = `def max_divisibility(nums, divisors):
    best, best_score = None, -1
    for d in sorted(divisors):
        score = sum(1 for x in nums if x % d == 0)
        if score > best_score:
            best, best_score = d, score
    return best
`;

export const template = {
  category: "Enumeration",
  pattern: "Score each candidate and keep the best",
  templateName: "score-candidates-tie-break",
  title: "Find the maximum divisibility score",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Tie rule", text: "Prefer the larger divisor when the statement asks for it." },
    { name: "Score", text: "Change the score when it is a different count." },
    { name: "Output", text: "Return all tied divisors when needed." },
  ],
  patterns: [
    { name: "Score then pick", text: "Each candidate gets a score, then the best is chosen." },
    { name: "Sorted tie break", text: "Sorting first makes the smaller divisor win ties." },
    { name: "Brute force", text: "The number of candidates is small enough to try each." },
  ],
};
