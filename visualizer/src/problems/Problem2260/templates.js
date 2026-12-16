// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the last-seen index: a repeat of a value gives a window, and the shortest window wins.

const SIMILAR = [
  { number: 219, title: 'Contains Duplicate II', relation: 'similar_to', pattern: 'store the last index for each value and compare with the current index' },
  { number: 220, title: 'Contains Duplicate III', relation: 'similar_to', pattern: 'a window that keeps the best candidate among recent positions' },
];

const CODE = `def min_consecutive_cards(cards):
    last = {}
    best = -1
    for i, card in enumerate(cards):
        if card in last:
            length = i - last[card] + 1    # the window from the earlier copy to here
            if best == -1 or length < best:
                best = length
        last[card] = i
    return best
`;

export const template = {
  category: 'Hashing',
  pattern: 'Last-seen index for shortest repeat',
  templateName: 'last-seen-shortest-gap',
  title: 'Shortest run that contains a repeated card',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Window length', text: 'Change the length formula if the answer counts gaps rather than cards.' },
    { name: 'No repeat', text: 'Return the sentinel when no value appears twice, as the loop leaves it unset.' },
    { name: 'Value range', text: 'With a small value range, an array of last positions replaces the map.' },
  ],
  patterns: [
    { name: 'Last occurrence', text: 'Only the most recent copy can make the shortest window with the current one.' },
    { name: 'Scan once', text: 'One pass records positions and checks each new card against its last copy.' },
    { name: 'Minimum over repeats', text: 'Each repeat is a candidate, and the smallest one is kept.' },
  ],
};
