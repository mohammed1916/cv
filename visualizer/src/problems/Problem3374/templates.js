-- Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
-- The template is a text transform per word: uppercase the first letter of each word and lowercase the rest.

export const template = {
  category: 'SQL',
  pattern: 'Per-word text transform',
  templateName: 'sql-title-case',
  title: 'First letter capitalization II',
  similarProblems: [
    { number: 3368, title: 'First Letter Capitalization', relation: 'variation_of', pattern: 'the same capital-first rule on one string' },
    { number: 1667, title: 'Fix Names in a Table', relation: 'similar_to', pattern: 'change the case of a text column' },
  ],
  code: `SELECT title_id,
       CONCAT(UPPER(LEFT(title, 1)), LOWER(SUBSTRING(title, 2))) AS capitalized
FROM titles
ORDER BY title_id;
`,
  commonChanges: [
    { name: 'Word boundaries', text: 'Use a helper to capitalise after each space or hyphen when the title rule needs it.' },
  ],
  patterns: [
    { name: 'Per row transform', text: 'Apply one expression to every row of a text column.' },
  ],
};
