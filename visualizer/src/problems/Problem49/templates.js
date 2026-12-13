// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the canonical-key hash-map method: map each element to a key that equal-category elements share, then collect elements by key.

const SIMILAR = [
  { number: 242, title: 'Valid Anagram', relation: 'variation_of', pattern: 'the same canonical signature, but only checks whether two strings match' },
  { number: 438, title: 'Find All Anagrams in a String', relation: 'similar_to', pattern: 'a sliding window whose letter counts are compared against a target signature' },
  { number: 347, title: 'Top K Frequent Elements', relation: 'similar_to', pattern: 'a hash map groups equal items by value, then the groups are ranked' },
];

const CODE = `def group_anagrams(strs):
    groups = {}
    for word in strs:
        key = ''.join(sorted(word))
        if key not in groups:
            groups[key] = []
        groups[key].append(word)
    return list(groups.values())
`;

export const template = {
  category: 'Hashing',
  pattern: 'Canonical key grouping',
  templateName: 'canonical-key-hash-map',
  title: 'Group anagrams',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Key definition', text: 'Change how the key is built (letter counts, a sorted tuple, a character histogram) to match what counts as equivalent in the new problem.' },
    { name: 'Output order', text: 'Keep groups in first-seen order by using an insertion-ordered map, or sort the groups or their members if the problem asks for a fixed order.' },
    { name: 'Alphabet size', text: 'For a small fixed alphabet, a count array of 26 entries can replace sorting and gives a linear-time key.' },
  ],
  patterns: [
    { name: 'Same key, same group', text: 'Elements that are equivalent under the problem rule produce identical keys, so grouping reduces to one dictionary lookup per element.' },
    { name: 'Create on first sight', text: 'A group is created the first time its key appears, so no separate pass is needed to discover the groups.' },
    { name: 'Key as the design step', text: 'Most of the work is choosing a key that is equal for equivalent items and different otherwise; the grouping loop itself stays the same.' },
  ],
};
