// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are nearby problems that use the same kind of method; changes show how the method moves when the rule moves.
const CODE = `def count_special(word):
    lower = {c for c in word if c.islower()}
    upper = {c for c in word if c.isupper()}
    return len({c for c in lower if c.upper() in upper})   # letters present in both cases
`;

export const template = {
  category: 'Strings',
  pattern: 'Set membership on letter cases',
  templateName: 'set-case-intersection',
  title: 'Count the number of special characters',
  similarProblems: [
    { number: 2309, title: 'Greatest English Letter in Upper and Lower Case', relation: 'similar_to', pattern: 'a letter that appears in both cases' },
    { number: 3121, title: 'Count the Number of Special Characters II', relation: 'variation_of', pattern: 'adds an order rule between cases' },
  ],
  code: CODE,
  commonChanges: [
    { name: 'Order rule', text: 'Version II demands every lowercase copy comes before the first uppercase copy.' },
    { name: 'Count both', text: 'Count letters that are special or only lowercase.' },
  ],
  patterns: [
    { name: 'Two sets', text: 'Collect lowercase and uppercase letters separately.' },
    { name: 'Intersection', text: 'Count letters present in both sets.' },
  ],
};
