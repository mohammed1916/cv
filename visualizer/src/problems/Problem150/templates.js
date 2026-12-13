// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the stack-of-pending-operands method: push values, and when an operator arrives, pop its two operands, combine them, and push the result.

const SIMILAR = [
  { number: 227, title: 'Basic Calculator II', relation: 'variation_of', pattern: 'the same stack of operands, but the input is infix and operator precedence decides when to combine' },
  { number: 224, title: 'Basic Calculator', relation: 'similar_to', pattern: 'a stack holds results waiting for a parenthesis or a sign to be resolved' },
  { number: 394, title: 'Decode String', relation: 'similar_to', pattern: 'a stack saves the outer state, and a closing marker pops it back to combine the pieces' },
];

const CODE = `def eval_rpn(tokens):
    stack = []
    for t in tokens:
        if t in ('+', '-', '*', '/'):
            b = stack.pop()
            a = stack.pop()
            if t == '+':
                result = a + b
            elif t == '-':
                result = a - b
            elif t == '*':
                result = a * b
            else:
                # Truncate toward zero, which integer division with floors would not do for negatives.
                q = abs(a) // abs(b)
                result = q if (a >= 0) == (b >= 0) else -q
            stack.append(result)
        else:
            stack.append(int(t))
    return stack[-1]
`;

export const template = {
  category: 'Stack',
  pattern: 'Stack of pending operands',
  templateName: 'postfix-stack-eval',
  title: 'Evaluate reverse Polish notation',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Operator set', text: 'Add or remove operators in the branch that combines two values; the pop, combine, push cycle stays the same.' },
    { name: 'Division rule', text: 'Change how the quotient is rounded (floor, ceiling, or truncation toward zero) inside the operator branch only.' },
    { name: 'Unary operator', text: 'Pop one value instead of two for a unary operator, such as negation, and push its result back.' },
  ],
  patterns: [
    { name: 'Newest value is the right operand', text: 'The value popped first sits on top, so it was pushed last and becomes the right operand; the next pop gives the left operand.' },
    { name: 'Pop, combine, push', text: 'Each operator replaces two stack entries with one result, so the stack shrinks by exactly one for every operator read.' },
    { name: 'Validate the final stack', text: 'A well-formed expression leaves exactly one value; the answer is read from the top once every token has been processed.' },
  ],
};
