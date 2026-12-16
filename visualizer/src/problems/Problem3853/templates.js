// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template keeps the last index of each character and merges the pair of close characters in one scan.

const SIMILAR = [
  { number: 3, title: 'Longest Substring Without Repeating Characters', relation: 'similar_to', pattern: 'track the last position of each character' },
];

const CODE = `def merge_close_characters(s, gap):
    last = {}
    out = []
    for i, ch in enumerate(s):
        if ch in last and i - last[ch] <= gap:
            out.pop()                # merge with the close earlier copy
        last[ch] = i
        out.append(ch)
    return "".join(out)
`;

export const template = {
  category: 'Strings',
  pattern: 'Last seen within a gap',
  templateName: 'last-seen-merge',
  title: 'Merge close characters',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Gap rule', text: 'Change the distance test to the statement limit.' },
    { name: 'Merge action', text: 'Change what the merge does to the characters, such as keeping one.' },
  ],
  patterns: [
    { name: 'Last index', text: 'Only the most recent copy of a character matters for the distance.' },
    { name: 'Output stack', text: 'The output acts as a stack, so a merge removes the last kept copy.' },
  ],
};
