// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 201, title: "Bitwise AND of Numbers Range", relation: "similar_to", pattern: "fold many numbers with AND" },
  { number: 136, title: "Single Number", relation: "similar_to", pattern: "fold many numbers with a bitwise operator" },
];

const CODE = `def permission_summary(permissions):
    common = permissions[0]
    combined = permissions[0]
    for value in permissions[1:]:
        common &= value        # a bit stays only if every row has it
        combined |= value      # a bit appears if any row has it
    return common, combined
`;

export const template = {
  category: "SQL",
  pattern: "Bitwise AND and OR over a column",
  templateName: "bitwise-aggregate-column",
  title: 'Bitwise user permissions analysis',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Per user", text: "Group by user first when the statement wants one result per user." },
    { name: "Different operator", text: "Use XOR for a parity of permission flags instead of AND or OR." },
    { name: "Named flags", text: "Test one flag with a bitwise AND against its mask." },
  ],
  patterns: [
    { name: "Fold with AND", text: "The common permissions are the bits that every row has." },
    { name: "Fold with OR", text: "The combined permissions are the bits that any row has." },
    { name: "Start values", text: "Start AND from the first row, or from all ones, and OR from zero." },
  ],
};
