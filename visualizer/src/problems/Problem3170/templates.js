// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 1047, title: "Remove All Adjacent Duplicates In String", relation: "similar_to", pattern: "stack-based removal as a rule fires" },
  { number: 402, title: "Remove K Digits", relation: "similar_to", pattern: "remove characters to make the result smallest" },
  { number: 316, title: "Remove Duplicate Letters", relation: "similar_to", pattern: "keep the result lexicographically smallest" },
];

const CODE = `import heapq

def clear_stars(s):
    removed = [False] * len(s)
    stacks = {ch: [] for ch in "abcdefghijklmnopqrstuvwxyz"}   # indices by letter
    for i, ch in enumerate(s):
        if ch == "*":
            for letter in "abcdefghijklmnopqrstuvwxyz":
                if stacks[letter]:
                    removed[stacks[letter].pop()] = True    # remove the smallest letter's latest index
                    break
            removed[i] = True
        else:
            stacks[ch].append(i)
    return "".join(ch for i, ch in enumerate(s) if not removed[i])
`;

export const template = {
  category: 'Stacks',
  pattern: 'Remove the smallest item on demand',
  templateName: 'letter-stacks-remove',
  title: 'Lexicographically minimum string after removing stars',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Which letter", text: "Remove the largest letter instead by scanning the alphabet from the end." },
    { name: "Which copy", text: "The latest copy of the smallest letter is removed; the earliest copy would give a different string." },
    { name: "Heap version", text: "A heap keyed by letter and negative index replaces the 26-letter scan." },
  ],
  patterns: [
    { name: "Bucket by letter", text: "Keep a stack of indices per letter so the smallest available letter is quick to find." },
    { name: "Star removes two", text: "A star removes itself and one earlier character." },
    { name: "Mark and rebuild", text: "Mark removed indices, then rebuild the string once." },
  ],
};
