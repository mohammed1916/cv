// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is enumeration with a bit count: try every hour and minute bit pattern, keep those with the wanted number of set bits and in range.

const SIMILAR = [
  { number: 191, title: "Number of 1 Bits", relation: 'similar_to', pattern: "count set bits of a value one bit at a time" },
  { number: 78, title: "Subsets", relation: 'variation_of', pattern: "enumerate every combination of choices and keep the ones that pass a test" },
  { number: 77, title: "Combinations", relation: 'similar_to', pattern: "choose a fixed count of items and build each choice" },
];

const CODE = `class Solution:
    def readBinaryWatch(self, turnedOn: int) -> List[str]:
        out = []
        for h in range(12):
            for m in range(60):
                if bin(h).count('1') + bin(m).count('1') == turnedOn:
                    out.append(f'{h}:{m:02d}')
        return out
`;

export const template = {
  category: "Bit manipulation",
  pattern: "Enumerate bit patterns and filter by count and range",
  templateName: "bit-pattern-enumeration",
  title: "Binary watch",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Different total", text: "Change the target count; the enumeration and the filter stay the same." },
    { name: "More lights", text: "Add a third group of bits, such as seconds, and count across all groups." },
    { name: "Sorted output", text: "Sort the strings at the end, because the enumeration does not produce them in time order." },
  ],
  patterns: [
    { name: "Small space enumerated directly", text: "Only 12 by 60 pairs exist, so checking every one is cheaper than any clever counting." },
    { name: "Count the bits of each part", text: "The total set bits is the sum of the bits in the hour and in the minute." },
  ],
};
