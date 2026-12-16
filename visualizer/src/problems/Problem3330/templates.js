// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a run count over a string: each run of equal letters contributes choices for the original typing.

export const template = {
  category: 'Counting',
  pattern: 'Count runs then combine',
  templateName: 'run-length-count',
  title: 'Find the original typed string I',
  similarProblems: [
    { number: 443, title: 'String Compression', relation: 'similar_to', pattern: 'scan runs of equal characters' },
    { number: 1446, title: 'Consecutive Characters', relation: 'similar_to', pattern: 'measure the longest run' },
  ],
  code: `def typed_options(word):
    total = 1
    run = 1
    # each extra letter in a run is a possible typing mistake
    for i in range(1, len(word)):
        if word[i] == word[i - 1]:
            run += 1
        else:
            total += run - 1
            run = 1
    total += run - 1
    return total + 1
`,
  commonChanges: [
    { name: 'Mistake rule', text: 'Change how a run contributes when mistakes are limited.' },
  ],
  patterns: [
    { name: 'Run contribution', text: 'Each run of equal characters adds its own choices.' },
  ],
};
