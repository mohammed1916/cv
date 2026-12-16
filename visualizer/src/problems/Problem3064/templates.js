// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are nearby problems that use the same kind of method; changes show how the method moves when the rule moves.
import { python } from './algorithm';

export const template = {
  category: 'Bit Manipulation',
  pattern: 'Recover bits with queries',
  templateName: 'bit-by-bit-query',
  title: 'Guess the number using bitwise questions',
  similarProblems: [
    { number: 3094, title: 'Guess the Number Using Bitwise Questions II', relation: 'variation_of', pattern: 'same oracle idea with two numbers' },
    { number: 191, title: 'Number of 1 Bits', relation: 'similar_to', pattern: 'read a number one bit at a time' },
  ],
  code: python,
  commonChanges: [
    { name: 'Two hidden numbers', text: 'Version II asks about both numbers and uses the shared bits to separate them.' },
    { name: 'Fewer questions', text: 'Group several bits into one mask only when the oracle answers allow it.' },
  ],
  patterns: [
    { name: 'One bit at a time', text: 'Ask about each power of two to learn whether that bit is set.' },
    { name: 'Rebuild the number', text: 'OR the confirmed bits together.' },
  ],
};
