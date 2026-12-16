// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template tries each number of parts k, and for each k checks that the message splits into parts whose lengths fit the limit.

const SIMILAR = [
  { number: 468, title: 'Validate IP Address', relation: 'similar_to', pattern: 'split a string into parts and check each part' },
  { number: 1, title: 'Two Sum', relation: 'similar_to', pattern: 'enumerate candidates and check each' },
];

const CODE = `function splitMessage(message, limit) {
  const n = message.length
  for (let k = 1; k <= n; k++) {
    const suffix = String(k).length + 3
    const result = []
    let at = 0
    let ok = true
    for (let part = 1; part <= k; part++) {
      const tag = \`<\${part}/\${k}>\`
      const room = limit - tag.length
      if (room <= 0) { ok = false; break }
      result.push(message.slice(at, at + room) + tag)
      at += room
    }
    if (ok && at >= n) return result
  }
  return []
}`;

export const template = {
  category: 'String',
  pattern: 'Try each part count',
  templateName: 'try-part-count',
  title: 'Split a message into parts with a length limit',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Tag length', text: 'Each part adds a tag whose length depends on the part count, so the room per part changes.' },
    { name: 'Impossible limit', text: 'If no part count works, the answer is an empty list.' },
    { name: 'Short message', text: 'A message that fits in one part still uses the one-part tag.' },
  ],
  patterns: [
    { name: 'Smallest count first', text: 'The first part count that works is the fewest parts.' },
    { name: 'Room per part', text: 'Each part keeps its share of characters after its tag is reserved.' },
    { name: 'Check coverage', text: 'The message must be fully used once the parts are built.' },
  ],
};
