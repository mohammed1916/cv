// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Operator stack by precedence.
import { python } from './algorithm';

export const template = {
  category: 'Stack',
  pattern: 'Operator stack by precedence',
  templateName: 'build-binary-expression-tree-from-infix-expression',
  title: 'Build Binary Expression Tree From Infix Expression',
  similarProblems: [
    { number: 224, title: 'Basic Calculator', relation: 'similar_to', pattern: 'parse infix with an operator stack and parentheses' },
    { number: 227, title: 'Basic Calculator II', relation: 'similar_to', pattern: 'precedence rules for plus, minus, times and divide' },
    { number: 1628, title: 'Design an Expression Tree With Evaluate Function', relation: 'general_pattern', pattern: 'build a tree for an expression' },
  ],
  code: python,
  commonChanges: [
    { name: 'More operators', text: 'Add an entry to the precedence table for each new operator.' },
    { name: 'Right associative', text: 'Pop only on strictly higher precedence for operators like power.' },
    { name: 'Postfix input', text: 'Skip the operator stack and combine nodes straight from a stack of operands.' },
  ],
  patterns: [
    { name: 'Two stacks', text: 'One stack holds finished subtrees; the other holds operators waiting.' },
    { name: 'Combine on precedence', text: 'Pop and build while the stack top has equal or higher precedence.' },
    { name: 'Parentheses fence', text: 'An opening bracket stops the combining until its closing bracket arrives.' },
  ],
};
