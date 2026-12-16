// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const CODE = `from collections import defaultdict

def longest_special(s, times=3):
    runs = defaultdict(list)                 # letter -> lengths of its runs
    i = 0
    while i < len(s):
        j = i
        while j < len(s) and s[j] == s[i]:
            j += 1
        runs[s[i]].append(j - i)
        i = j
    best = -1
    for lengths in runs.values():
        lengths.sort(reverse=True)
        for L in range(1, lengths[0] + 1):
            # a run of length L contributes L-substrings; count them across runs
            count = sum(max(0, r - L + 1) for r in lengths)
            if count >= times:
                best = max(best, L)
    return best
`;

export const template = {
  category: 'Strings',
  pattern: 'Run lengths per letter',
  templateName: 'run-length-threshold',
  title: 'Longest special substring that occurs thrice',
  similarProblems: [
    { number: 2982, title: "Find Longest Special Substring That Occurs Thrice II", relation: "variation_of", pattern: "same task with larger input" },
    { number: 1156, title: "Swap For Longest Repeated Character Substring", relation: "similar_to", pattern: "longest run of one repeated letter" },
    { number: 1446, title: "Consecutive Characters", relation: "similar_to", pattern: "run lengths in a string" },
  ],
  code: CODE,
  commonChanges: [
    { name: "Occurrence count", text: "Change the threshold of repeats to the number in the question." },
    { name: "Character class", text: "Group letters by class instead of by exact character when the rule allows." },
  ],
  patterns: [
    { name: "Runs first", text: "Break the string into runs so each letter is handled in blocks." },
    { name: "Count by length", text: "A run of length r gives r - L + 1 substrings of length L." },
    { name: "Run lengths", text: "Record every run length of each letter." },
  ],
};
