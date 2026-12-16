// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Cut the rolls into blocks that each contain every face; the first face missing from the last block sets the answer.

const SIMILAR = [
  { number: 1, title: "Two Sum", relation: "general_pattern", pattern: "a hash table tracks what has been seen" },
  { number: 2262, title: "Total Appeal of A String", relation: "general_pattern", pattern: "last-seen positions per value" },
  { number: 128, title: "Longest Consecutive Sequence", relation: "general_pattern", pattern: "a set of seen values" },
];

const CODE = `def shortest_impossible(rolls, k):
    blocks = 0
    seen = set()
    for r in rolls:
        seen.add(r)
        if len(seen) == k:           # this block holds every face
            blocks += 1
            seen.clear()
    return blocks + 1
`;

export const template = {
  category: "Greedy",
  pattern: "Greedy blocks that contain every value",
  templateName: "greedy-cover-blocks",
  title: "Shortest impossible sequence of rolls",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Face count", text: "Change k when the die has another number of faces." },
    { name: "Answer length", text: "Return the length instead of the count when the statement asks for it." },
    { name: "Start value", text: "Reset the block at the start when the rolls are numbered from zero." },
  ],
  patterns: [
    { name: "Greedy blocks", text: "Closing a block as soon as it is full gives the most blocks." },
    { name: "Reset on full", text: "Clearing the set starts the next block fresh." },
    { name: "Missing face", text: "The first block that fails to fill is the one that sets the answer." },
  ],
};
