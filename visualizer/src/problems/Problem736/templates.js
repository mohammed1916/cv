// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a recursive evaluator with a stack of variable scopes.
import { python } from './algorithm';

const SIMILAR = [
  { number: 224, title: 'Basic Calculator', relation: 'similar_to', pattern: 'a stack of pending results for nested groups' },
  { number: 394, title: 'Decode String', relation: 'similar_to', pattern: 'a stack that saves the outer state before a nested group' },
  { number: 770, title: 'Basic Calculator IV', relation: 'similar_to', pattern: 'expression parsing with a variable map' },
];

export const template = {
  category: 'Stack',
  pattern: 'Recursive evaluation with a scope stack',
  templateName: 'scope-stack-evaluate',
  title: 'Parse Lisp expression',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Let with scopes', text: 'Push a new variable map for each nested group and pop it when the group ends.' },
    { name: 'Other operators', text: 'Add operators as new named functions in the same dispatch table.' },
    { name: 'Tokenising', text: 'Split the text into tokens first, which makes the parser simpler.' },
  ],
  patterns: [
    { name: 'Read the head first', text: 'The first token in a group names the operation, which decides how the rest is read.' },
    { name: 'Inner scope wins', text: 'A variable looked up in a nested scope shadows the outer one.' },
    { name: 'Stack restores state', text: 'Popping the scope restores the variables that were in effect before the group.' },
  ],
};
