// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the parity-count method: XOR keeps only the parity of set bits, so each array reduces to two counts.

export const template = {
  category: 'Bit Manipulation',
  pattern: 'Parity counts',
  templateName: 'parity-count-triples',
  title: 'Count triplets with even XOR of set bits',
  similarProblems: [
    { number: 1310, title: 'XOR Queries of a Subarray', relation: 'similar_to', pattern: 'XOR of a range reduces to a prefix XOR' },
    { number: 2425, title: 'Bitwise XOR of All Pairings', relation: 'similar_to', pattern: 'each value appears a fixed number of times, so only parity matters' },
  ],
  code: `def count_even_triples(a, b, c):
    def split(values):
        even = sum(1 for v in values if bin(v).count("1") % 2 == 0)
        return even, len(values) - even

    ea, oa = split(a)
    eb, ob = split(b)
    ec, oc = split(c)
    # parity of a XOR b XOR c is even when the three parities XOR to 0
    return ea * eb * ec + ea * ob * oc + oa * eb * oc + oa * ob * ec
`,
  commonChanges: [
    { name: 'Number of arrays', text: 'More arrays add one more parity table; the combine step stays constant per array.' },
    { name: 'Target parity', text: 'An odd target swaps which parity combinations are summed.' },
  ],
  patterns: [
    { name: 'Parity reduction', text: 'Popcount parity adds under XOR, so each value reduces to one bit.' },
    { name: 'Count, not enumerate', text: 'Keep how many values have each parity instead of listing every triple.' },
  ],
};
