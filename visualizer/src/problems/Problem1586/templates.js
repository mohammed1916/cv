// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is an ordered cursor: a sorted list with a position that moves forward and back.

const SIMILAR = [
  { number: 173, title: 'Binary Search Tree Iterator', relation: 'variation_of', pattern: 'in-order values with a forward-only cursor' },
  { number: 284, title: 'Peeking Iterator', relation: 'similar_to', pattern: 'a cursor that can look before moving' },
  { number: 341, title: 'Flatten Nested List Iterator', relation: 'similar_to', pattern: 'a stack or list drives the next value' },
];

const CODE = `def bst_iterator(sorted_values, ops):
    cursor = -1                       # before the first value
    answers = []
    for op in ops:
        if op == "next":
            if cursor + 1 < len(sorted_values):
                cursor += 1
                answers.append(sorted_values[cursor])
            else:
                answers.append(None)
        elif op == "prev":
            if cursor - 1 >= 0:
                cursor -= 1
                answers.append(sorted_values[cursor])
            else:
                answers.append(None)
        elif op == "hasNext":
            answers.append(cursor + 1 < len(sorted_values))
        elif op == "hasPrev":
            answers.append(cursor - 1 >= 0)
    return answers
`;

export const template = {
  category: 'Design',
  pattern: 'Bidirectional cursor over sorted values',
  templateName: 'bidirectional-cursor',
  title: 'Bidirectional iterator over sorted values',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Start position', text: 'Start the cursor on the first value when the iterator should not begin before it.' },
    { name: 'Source order', text: 'Build the sorted list in order first; the cursor logic stays the same.' },
    { name: 'Extra queries', text: 'Add a new operation by writing one branch that reads the cursor.' },
  ],
  patterns: [
    { name: 'Sentinel start', text: 'A cursor before index zero makes the first next call land on the first value.' },
    { name: 'Check then move', text: 'Every move checks the bounds before changing the cursor.' },
    { name: 'Answer in order', text: 'Each operation appends one answer, so the output lines up with the input.' },
  ],
};
