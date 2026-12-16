// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'String',
  pattern: 'Prefix DP over positions',
  templateName: 'problem3995-main',
  title: 'Minimum Cost to Convert String III',
  similarProblems: [
    { number: 44, title: "Wildcard Matching", relation: "similar_to", pattern: "a pattern with wildcards matched against text, position by position" },
    { number: 72, title: "Edit Distance", relation: "similar_to", pattern: "cheapest way to transform one string into another with a table over positions" },
    { number: 2707, title: "Extra Characters in a String", relation: "similar_to", pattern: "prefix table where each position tries pieces that end there" },
  ],
  code: python,
  commonChanges: [
    { name: "Cost of a wildcard", text: "Here each wildcard adds one to a rule cost. Change that term if wildcards are free or cost more." },
    { name: "Unchanged letters", text: "Copying a letter that already matches is free. If it had a cost, add it to that transition." },
    { name: "Overlapping rules", text: "Several rules can start at one position; the table takes the cheapest result over all of them." },
  ],
  patterns: [
    { name: "Prefix table", text: "dp[i] is the cheapest way to convert the first i letters; start with dp[0] = 0." },
    { name: "Try every rule", text: "From each reachable position, test each rule that fits the source and gives the target piece." },
    { name: "Unreachable end", text: "If the last cell is still infinite, report that conversion is impossible." },
  ],
};
