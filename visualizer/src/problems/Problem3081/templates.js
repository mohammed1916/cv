// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Each new letter costs its current count, so fill each question mark with the least-used letter, then place the chosen letters in sorted order.

const SIMILAR = [
  { number: 316, title: "Remove Duplicate Letters", relation: "general_pattern", pattern: "choose letters by a rule of order" },
  { number: 402, title: "Remove K Digits", relation: "general_pattern", pattern: "a greedy stack over choices" },
  { number: 767, title: "Reorganize String", relation: "general_pattern", pattern: "spread letters by count" },
];

const CODE = `def minimise_value(s):
    count = [0] * 26
    for ch in s:
        if ch != "?":
            count[ord(ch) - 97] += 1
    fill = []
    for _ in range(s.count("?")):
        best = min(range(26), key=lambda i: count[i])
        count[best] += 1
        fill.append(chr(97 + best))
    fill.sort()
    out = []
    it = iter(fill)
    for ch in s:
        out.append(next(it) if ch == "?" else ch)
    return "".join(out)
`;

export const template = {
  category: "Greedy",
  pattern: "Least-used letter first, then sort",
  templateName: "least-used-fill-sorted",
  title: "Replace question marks to minimise value",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Alphabet", text: "Use a different letter set when the input uses other characters." },
    { name: "Ties", text: "Choose the smallest letter on a tie, as min does." },
    { name: "Output", text: "Return the fill letters only when asked." },
  ],
  patterns: [
    { name: "Cheapest next", text: "Each new letter costs its current count, so use the least used." },
    { name: "Sort the fill", text: "Placing the fill letters in order makes the result smallest." },
    { name: "Count first", text: "Counts of the fixed letters are gathered before filling." },
  ],
};
