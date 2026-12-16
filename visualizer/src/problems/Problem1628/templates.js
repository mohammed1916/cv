// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is postfix evaluation with a stack: operands wait, and each operator pops two values.

const SIMILAR = [
  { number: 150, title: 'Evaluate Reverse Polish Notation', relation: 'variation_of', pattern: 'a stack of operands; each operator pops two' },
  { number: 227, title: 'Basic Calculator II', relation: 'similar_to', pattern: 'a stack holds values until a lower-priority step runs' },
  { number: 772, title: 'Basic Calculator III', relation: 'similar_to', pattern: 'nested groups handled with a stack' },
];

const CODE = `def evaluate_postfix(tokens):
    ops = {"+", "-", "*", "/"}
    stack = []
    for tok in tokens:
        if tok not in ops:
            stack.append(int(tok))
        else:
            right = stack.pop()
            left = stack.pop()
            if tok == "+":
                stack.append(left + right)
            elif tok == "-":
                stack.append(left - right)
            elif tok == "*":
                stack.append(left * right)
            else:
                stack.append(int(left / right))
    return stack[-1]
`;

export const template = {
  category: 'Stack',
  pattern: 'Postfix evaluation on a stack',
  templateName: 'postfix-stack-eval',
  title: 'Evaluate postfix tokens with a stack',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Operator set', text: 'Add an operator by adding one branch that pops two values.' },
    { name: 'Division rule', text: 'Change the rounding when division truncates differently.' },
    { name: 'Tree form', text: 'For a tree, build children from the stack entries instead of numbers.' },
  ],
  patterns: [
    { name: 'Operands wait', text: 'Numbers push onto the stack and stay until an operator needs them.' },
    { name: 'Right before left', text: 'The top value is the right operand, so it is popped first.' },
    { name: 'One value at the end', text: 'A valid postfix list leaves exactly one value on the stack.' },
  ],
};
