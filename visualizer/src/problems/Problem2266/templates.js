// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Split the presses into runs, count the ways each run can be grouped, and multiply the counts.

const SIMILAR = [
  { number: 70, title: "Climbing Stairs", relation: "similar_to", pattern: "the number of ways to build a length with steps" },
  { number: 509, title: "Fibonacci Number", relation: "general_pattern", pattern: "a recurrence on the last few values" },
  { number: 1137, title: "N-th Tribonacci Number", relation: "general_pattern", pattern: "a sum of the last several values" },
];

const CODE = `def count_texts(pressed):
    MOD = 1000000007
    total = 1
    i = 0
    while i < len(pressed):
        j = i
        while j < len(pressed) and pressed[j] == pressed[i]:
            j += 1
        length = j - i
        limit = 4 if pressed[i] in "79" else 3
        ways = [1] + [0] * length
        for size in range(1, length + 1):
            for k in range(1, min(size, limit) + 1):
                ways[size] = (ways[size] + ways[size - k]) % MOD
        total = total * ways[length] % MOD
        i = j
    return total
`;

export const template = {
  category: "Dynamic Programming",
  pattern: "Runs of equal symbols with tiling counts",
  templateName: "run-length-ways-product",
  title: "Count the text messages from key presses",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Group limit", text: "Change the largest group size per key when the keypad differs." },
    { name: "Modulus", text: "Keep the modulus when the statement gives it." },
    { name: "Run length", text: "Cap the run length only when the statement limits it." },
  ],
  patterns: [
    { name: "Split into runs", text: "Each run of the same key is independent of the others." },
    { name: "Recurrence per run", text: "A group of k presses has a count built from smaller groups." },
    { name: "Multiply runs", text: "Independent runs multiply their counts." },
  ],
};
