// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Scan left to right with a stack of letters: each digit deletes the closest letter to its left, which is the top of the stack.

const SIMILAR = [
  { number: 1047, title: "Remove All Adjacent Duplicates In String", relation: "similar_to", pattern: "a stack that removes a pair" },
  { number: 20, title: "Valid Parentheses", relation: "similar_to", pattern: "a stack matched from the top" },
  { number: 394, title: "Decode String", relation: "general_pattern", pattern: "a stack for nested steps" },
];

const CODE = `def clear_digits(s):
    stack = []
    for ch in s:
        if ch.isdigit():
            if stack:
                stack.pop()
        else:
            stack.append(ch)
    return "".join(stack)
`;

export const template = {
  category: "Stack",
  pattern: "Stack that cancels the nearest letter",
  templateName: "stack-cancel-nearest",
  title: "Clear digits",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Delete rule", text: "Delete a different group when digits remove more than one letter." },
    { name: "Order", text: "Scan from the right when the deletion goes the other way." },
    { name: "Output", text: "Return the count of letters when asked." },
  ],
  patterns: [
    { name: "Nearest on the left", text: "The top of the stack is the closest letter." },
    { name: "Stack as a list", text: "A list gives constant push and pop." },
    { name: "One pass", text: "Each character is handled once." },
  ],
};
