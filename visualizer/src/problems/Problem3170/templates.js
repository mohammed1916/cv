// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the stack with removal: a star removes the smallest remaining character to its left.

const SIMILAR = [
  { number: 1047, title: 'Remove All Adjacent Duplicates In String', relation: 'similar_to', pattern: 'a stack removes characters as a rule fires' },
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
    { name: 'Which item', text: 'Change the letter order to remove the largest or a different item.' },
    { name: 'Tie rule', text: 'Change which occurrence is removed when letters repeat.' },
  ],
  patterns: [
    { name: 'Bucket by letter', text: 'Keep indices per letter so the smallest available letter is quick to find.' },
    { name: 'Remove on star', text: 'A star removes one character and itself.' },
  ],
};
