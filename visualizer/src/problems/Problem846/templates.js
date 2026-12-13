// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the greedy smallest-first method: count the cards, then repeatedly start a run at the smallest remaining card.

const SIMILAR = [
  { number: 1296, title: 'Divide Array in Sets of K Consecutive Numbers', relation: 'variation_of', pattern: 'the same smallest-first grouping of consecutive values, applied to a full partition into sets' },
  { number: 659, title: 'Split Array into Consecutive Subsequences', relation: 'similar_to', pattern: 'build consecutive runs greedily from the smallest value and check that each run can be extended' },
  { number: 954, title: 'Array of Doubled Pairs', relation: 'similar_to', pattern: 'count the values, process the smallest first, and pair each one with its partner by count' },
];

const CODE = `from collections import Counter

def is_n_straight_hand(hand, group_size):
    if len(hand) % group_size:
        return False
    count = Counter(hand)
    for card in sorted(count):
        c = count[card]
        if c > 0:
            for k in range(card, card + group_size):
                if count[k] < c:
                    return False
                count[k] -= c
    return True
`;

export const template = {
  category: 'Greedy',
  pattern: 'Smallest remaining value starts a group',
  templateName: 'smallest-first-greedy-count',
  title: 'Hand of straights',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Group size', text: 'Change the length of each run; the smallest value still starts the run and the same count is consumed along it.' },
    { name: 'Gap rule', text: 'If consecutive members may skip values, replace the fixed run with a rule for the next allowed value and keep the smallest-first order.' },
    { name: 'Return value', text: 'Return the groups themselves instead of a boolean by recording each run as it is built; the count bookkeeping stays the same.' },
  ],
  patterns: [
    { name: 'Smallest value is forced', text: 'The smallest remaining value cannot belong to any group that starts later, so it must start a group now.' },
    { name: 'Count, then consume', text: 'Keeping one count per distinct value turns the whole hand into a few subtractions instead of individual card moves.' },
    { name: 'Fail on the first shortage', text: 'If a needed value has too few copies, no rearrangement can help, so the scan can stop with False.' },
  ],
};
