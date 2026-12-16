// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
const CODE = `seconds = 0
while "01" in s:
    s = s.replace("01", "10")    # every 01 pair swaps in the same second
    seconds += 1
return seconds
`;

export const template = {
  category: 'String',
  pattern: 'Simulate shifts of 01 pairs',
  templateName: 'binary-shift-simulation',
  title: 'Time Needed to Rearrange a Binary String',
  similarProblems: [
    { number: 283, title: "Move Zeroes", relation: "similar_to", pattern: "items move past others one step at a time" },
    { number: 75, title: "Sort Colors", relation: "similar_to", pattern: "a binary arrangement driven by swaps" },
  ],
  code: CODE,
  commonChanges: [
    { name: "Count shortcut", text: "Track the zeros seen so far; time is the larger of the previous time plus one and the ones before this zero." },
    { name: "Simulate", text: "Brute force swaps 01 to 10 each second until none are left." },
  ],
  patterns: [
    { name: "Each second swap", text: "Every 01 pair becomes 10 at once, so all swaps in a round happen together." },
    { name: "Stop when none", text: "The process ends when no 01 pair remains." },
  ],
};
