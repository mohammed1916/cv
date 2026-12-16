// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
const CODE = `current = nums[:]
while len(current) > 1:
    nxt = []
    for i in range(len(current) // 2):
        a, b = current[2 * i], current[2 * i + 1]
        nxt.append(min(a, b) if i % 2 == 0 else max(a, b))
    current = nxt
return current[0]
`;

export const template = {
  category: 'Array',
  pattern: 'Pairwise halving rounds',
  templateName: 'pairwise-halving',
  title: 'Min Max Game',
  similarProblems: [
    { number: 1688, title: "Count of Matches in Tournament", relation: "similar_to", pattern: "repeated pairing that halves the field each round" },
    { number: 1046, title: "Last Stone Weight", relation: "similar_to", pattern: "keep reducing until one value remains" },
  ],
  code: CODE,
  commonChanges: [
    { name: "Recursive form", text: "Instead of rebuilding the list, compute each round in place on a prefix of the same array." },
    { name: "Other operations", text: "Swap the alternating min and max for sum or xor to change the pairing rule." },
  ],
  patterns: [
    { name: "Alternate by pair index", text: "Pair number even takes the minimum and odd takes the maximum." },
    { name: "Length is a power of two", text: "The list halves exactly each round, so the number of rounds is its log base two." },
  ],
};
