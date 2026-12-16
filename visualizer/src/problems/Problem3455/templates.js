// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a three-part match: earliest prefix, then middle, then suffix, keeping the shortest span.

const SIMILAR = [
  { number: 28, title: 'Find the Index of the First Occurrence in a String', relation: 'similar_to', pattern: 'find the earliest occurrence of a fixed part' },
  { number: 76, title: 'Minimum Window Substring', relation: 'similar_to', pattern: 'track the shortest span that covers required parts' },
];

const CODE = `def shortest_three_part_match(text, parts):
    prefix, middle, suffix = parts
    best = None
    for start in range(len(text)):
        if not text.startswith(prefix, start):
            continue
        p = start + len(prefix)
        m = text.find(middle, p)
        if m == -1:
            continue
        end = text.find(suffix, m + len(middle))
        if end == -1:
            continue
        length = end + len(suffix) - start
        best = length if best is None else min(best, length)
    return -1 if best is None else best
`;

export const template = {
  category: 'String',
  pattern: 'Earliest parts, shortest span',
  templateName: 'earliest-parts-span',
  title: 'Shortest span that matches three parts in order',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Part count', text: 'Add or remove a part when the match needs a different pattern.' },
    { name: 'Wildcards', text: 'Replace the fixed search with a pattern test when parts can vary.' },
    { name: 'Tie break', text: 'Compare start positions when two spans have the same length.' },
  ],
  patterns: [
    { name: 'Earliest first', text: 'Taking the earliest occurrence of each part gives the shortest span for that start.' },
    { name: 'Scan starts', text: 'Each start is tried once, and the best span is kept.' },
  ],
};
