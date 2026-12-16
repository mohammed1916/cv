// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const CODE = `def count_complete(word, k):
    def count_in_run(run):
        total = 0
        for size in range(1, 27):             # distinct letters allowed in one window
            if size * k > len(run):
                break
            counts = [0] * 26
            good = 0                          # letters whose count is exactly k
            left = 0
            for right, ch in enumerate(run):
                i = ord(ch) - 97
                counts[i] += 1
                if counts[i] == k: good += 1
                if counts[i] == k + 1: good -= 1
                if right - left + 1 > size * k:
                    j = ord(run[left]) - 97
                    if counts[j] == k: good -= 1
                    if counts[j] == k + 1: good += 1
                    counts[j] -= 1
                    left += 1
                if right - left + 1 == size * k and good == size:
                    total += 1
        return total
    total, start = 0, 0
    for i in range(1, len(word) + 1):         # split where neighbours are too far apart
        if i == len(word) or abs(ord(word[i]) - ord(word[i - 1])) > 2:
            total += count_in_run(word[start:i])
            start = i
    return total
`;

export const template = {
  category: 'Sliding Window',
  pattern: 'Split into runs, then count windows',
  templateName: 'run-split-window-count',
  title: 'Count complete substrings',
  similarProblems: [
    { number: 395, title: "Longest Substring with At Least K Repeating Characters", relation: "similar_to", pattern: "count letter occurrences in windows" },
    { number: 992, title: "Subarrays with K Different Integers", relation: "similar_to", pattern: "sliding windows tuned by a count" },
  ],
  code: CODE,
  commonChanges: [
    { name: "Window size", text: "Change the required count per letter, and the allowed number of distinct letters." },
    { name: "Gap rule", text: "Change the distance test that splits the string into runs." },
  ],
  patterns: [
    { name: "Break first", text: "Split the input into valid runs so each window only checks one run." },
    { name: "Exact counts", text: "Track how many letters hit exactly k so the window test is O(1)." },
    { name: "Split first", text: "Break the word where two neighbours differ by more than 2." },
  ],
};
