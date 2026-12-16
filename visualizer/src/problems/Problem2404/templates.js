// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
const CODE = `from collections import Counter

def most_frequent_even(nums):
    counts = Counter(v for v in nums if v % 2 == 0)   # only even values count
    best = -1
    for v in counts:
        if best == -1 or counts[v] > counts[best] or (counts[v] == counts[best] and v < best):
            best = v
    return best
`;

export const template = {
  category: 'Hashing',
  pattern: 'Count, then pick with a tie break',
  templateName: 'count-with-tie-break',
  title: 'Most frequent even value with the smallest tie break',
  similarProblems: [
    { number: 347, title: "Top K Frequent Elements", relation: "similar_to", pattern: "count then pick the best" },
    { number: 819, title: "Most Common Word", relation: "similar_to", pattern: "count items and break ties" },
  ],
  code: CODE,
  commonChanges: [
    { name: "Odd values", text: "Change the filter to odd values to count another group." },
    { name: "Tie rule", text: "Prefer the larger value instead of the smaller on a tie." },
  ],
  patterns: [
    { name: "Count evens", text: "Keep a map of counts for even numbers only." },
    { name: "Best with tie", text: "Choose higher count, then the smaller value; if there are no evens return minus one." },
  ],
};
