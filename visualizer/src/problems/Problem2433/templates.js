// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the XOR undo: each prefix XOR is the previous one XOR the current value, so XOR the neighbours to recover.

const SIMILAR = [
  { number: 1720, title: 'Decode XORed Array', relation: 'variation_of', pattern: 'XOR each entry with the previous one to undo the encoding' },
  { number: 136, title: 'Single Number', relation: 'similar_to', pattern: 'XOR cancels equal values, leaving the answer' },
];

const CODE = `def find_array(pref):
    answer = []
    for i in range(len(pref)):
        if i == 0:
            answer.append(pref[0])                 # the first prefix is the first value
        else:
            answer.append(pref[i] ^ pref[i - 1])   # undo one XOR step
    return answer
`;

export const template = {
  category: 'Bit Manipulation',
  pattern: 'Undo prefix XOR by neighbours',
  templateName: 'xor-undo-prefix',
  title: 'Recover an array from its prefix XOR values',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Other operator', text: 'Undo a prefix sum by subtracting neighbours instead of XORing.' },
    { name: 'Output range', text: 'Keep values in the stated range; XOR of in-range values stays in range.' },
    { name: 'Validity', text: 'The method always returns an array; a check is needed only if the input can be invalid.' },
  ],
  patterns: [
    { name: 'Inverse of a running operator', text: 'XOR is its own inverse, so the running step reverses with the same operator.' },
    { name: 'Neighbours carry the change', text: 'Each element is the difference between two adjacent prefixes.' },
    { name: 'One pass', text: 'The answer is built in a single left-to-right scan.' },
  ],
};
