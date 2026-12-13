// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the prefix dynamic-programming method: each position is counted from the one-step and two-step ways that can end there.

const SIMILAR = [
  { number: 639, title: 'Decode Ways II', relation: 'variation_of', pattern: 'the same prefix counting, with a wildcard digit that can stand for nine choices' },
  { number: 70, title: 'Climbing Stairs', relation: 'similar_to', pattern: 'each step is the sum of the ways from one and two steps back' },
  { number: 139, title: 'Word Break', relation: 'similar_to', pattern: 'a prefix is reachable when some valid piece ends exactly at it' },
];

const CODE = `def num_decodings(s):
    if not s or s[0] == "0":
        return 0
    prev_two, prev_one = 1, 1
    for i in range(1, len(s)):
        current = 0
        if s[i] != "0":
            current += prev_one
        pair = int(s[i - 1:i + 1])
        if 10 <= pair <= 26:
            current += prev_two
        prev_two, prev_one = prev_one, current
    return prev_one
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Prefix counting with one-step and two-step transitions',
  templateName: 'prefix-count-one-two-steps',
  title: 'Decode ways',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Allowed pieces', text: 'Change which one-character and two-character pieces are valid; the transitions keep the same shape and only the validity tests change.' },
    { name: 'Wildcard symbols', text: 'When a symbol can stand for several digits, multiply the one-step count by its number of choices and sum the pair cases that it can form.' },
    { name: 'Count versus best', text: 'To find the maximum or minimum over splits instead of the count, replace the sums with max or min while keeping the same two previous entries.' },
  ],
  patterns: [
    { name: 'Ends decide the state', text: 'Each prefix is counted by the ways that can end at its last character, so the answer builds from smaller prefixes.' },
    { name: 'Two rolling values', text: 'Only the two previous prefix counts are needed, so the table can be replaced by two variables.' },
    { name: 'Zero blocks a branch', text: 'A single zero cannot stand alone, so a branch is skipped there and only a valid two-character piece can carry the count past it.' },
  ],
};
