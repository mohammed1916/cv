// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a set lookup: a message is spam when it contains a banned word, counted once per distinct word.

export const template = {
  category: 'Hashing',
  pattern: 'Set membership test',
  templateName: 'banned-word-set',
  title: 'Report spam message',
  similarProblems: [
    { number: 1, title: 'Two Sum', relation: 'similar_to', pattern: 'a set answers membership quickly' },
    { number: 349, title: 'Intersection of Two Arrays', relation: 'similar_to', pattern: 'two sets decide which values match' },
  ],
  code: `def is_spam(message, banned):
    banned_set = set(banned)
    # a message is spam when at least two of its words are banned
    hits = sum(1 for word in message if word in banned_set)
    return hits >= 2
`,
  commonChanges: [
    { name: 'Threshold', text: 'Change the hit count in the final test; the set lookup stays the same.' },
    { name: 'Distinct', text: 'Count each banned word once when repeats should not add up.' },
  ],
  patterns: [
    { name: 'Set lookup', text: 'Turn the list into a set so each check is constant time.' },
  ],
};
