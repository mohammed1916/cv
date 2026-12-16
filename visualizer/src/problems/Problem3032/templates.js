// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Count distinct-digit numbers up to b and up to a minus one by walking the digits of each bound and adding whole blocks of arrangements.

const SIMILAR = [
  { number: 2376, title: "Count Special Integers", relation: "similar_to", pattern: "count numbers with distinct digits" },
  { number: 233, title: "Number of Digit One", relation: "general_pattern", pattern: "digit walk over a bound" },
  { number: 902, title: "Numbers At Most N Given Digit Set", relation: "general_pattern", pattern: "digit walk with allowed digits" },
];

const CODE = `def count_unique_upto(bound):
    digits = str(bound)
    n = len(digits)
    total = 0
    for length in range(1, n):
        ways = 9
        avail = 9
        for _ in range(length - 1):
            ways *= avail
            avail -= 1
        total += ways
    used = set()
    for i, ch in enumerate(digits):
        d = int(ch)
        remaining = n - i - 1
        for smaller in range(1 if i == 0 else 0, d):
            if smaller not in used:
                free = 10 - len(used) - 1
                ways = 1
                for k in range(remaining):
                    ways *= free - k
                total += ways
        if d in used:
            return total
        used.add(d)
    return total + 1
`;

export const template = {
  category: "Digit DP",
  pattern: "Digit walk counting numbers with distinct digits",
  templateName: "digit-walk-distinct-count",
  title: "Count numbers with unique digits up to a bound",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Bound", text: "Count below a bound instead of up to it by changing the final step." },
    { name: "Base", text: "Change the base when digits are not decimal." },
    { name: "Two bounds", text: "Subtract the smaller count from the larger." },
  ],
  patterns: [
    { name: "Whole blocks", text: "Shorter numbers and smaller prefixes add whole blocks of arrangements." },
    { name: "Prefix tight", text: "Once a digit matches the bound, the next choices are limited." },
    { name: "Used digits", text: "A set tracks the digits already placed." },
  ],
};
