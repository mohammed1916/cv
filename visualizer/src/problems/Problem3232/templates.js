// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Alice picks one set of numbers, and she wins whenever her choice has the larger sum, so she loses only on a tie.

const SIMILAR = [
  { number: 292, title: "Nim Game", relation: "general_pattern", pattern: "a fixed winning rule for a player" },
  { number: 877, title: "Stone Game", relation: "general_pattern", pattern: "compare totals between two players" },
  { number: 1, title: "Two Sum", relation: "general_pattern", pattern: "compare pairs against a target" },
];

const CODE = `def can_win(nums):
    single = sum(x for x in nums if x < 10)
    double = sum(x for x in nums if x >= 10)
    total = sum(nums)
    return single != total - single
`;

export const template = {
  category: "Game Theory",
  pattern: "Compare two sums on a rule",
  templateName: "compare-sums-win-rule",
  title: "Find if the digit game can be won",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Split rule", text: "Change the cut between single and double digits when the game differs." },
    { name: "Tie", text: "Count ties as wins when the statement allows it." },
    { name: "Output", text: "Return the choice when asked." },
  ],
  patterns: [
    { name: "Two candidate sums", text: "The game reduces to comparing two totals." },
    { name: "Tie loses", text: "Equal sums mean no win." },
    { name: "One pass", text: "Both totals come from one scan." },
  ],
};
