// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Start with n on the board and keep adding each number that fits the rule, until nothing new appears.

const SIMILAR = [
  { number: 202, title: "Happy Number", relation: "similar_to", pattern: "repeat a rule until a state repeats" },
  { number: 1, title: "Two Sum", relation: "general_pattern", pattern: "a hash set of values seen" },
  { number: 1653, title: "Minimum Deletions to Make String Balanced", relation: "general_pattern", pattern: "a fixed-point scan" },
];

const CODE = `def distinct_on_board(n):
    board = {n}
    changed = True
    while changed:
        changed = False
        for x in list(board):
            for i in range(1, n + 1):
                if x % i == 1 and i not in board:
                    board.add(i)
                    changed = True
    return len(board)
`;

export const template = {
  category: "Simulation",
  pattern: "Repeat a rule until nothing changes",
  templateName: "closure-until-stable",
  title: "Count distinct numbers on the board",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Rule", text: "Change the test when the step rule differs." },
    { name: "Limit", text: "Cap the number of rounds when the statement limits them." },
    { name: "Start", text: "Start from a different set when the board begins with values." },
  ],
  patterns: [
    { name: "Fixed point", text: "Repeating until no change finds the final set." },
    { name: "Set for seen", text: "A set stops values from being added twice." },
    { name: "Rule check", text: "Each candidate is tested with the same arithmetic rule." },
  ],
};
