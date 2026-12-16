// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a prefix build: each step extends the typed string, and every prefix that appears is recorded in order.

export const template = {
  category: 'Simulation',
  pattern: 'Record each state in order',
  templateName: 'prefix-state-record',
  title: 'Find the sequence of strings appeared on the screen',
  similarProblems: [
    { number: 1956, title: 'Minimum Time For K Virus Variants to Spread', relation: 'similar_to', pattern: 'step through states in order' },
    { number: 22, title: 'Generate Parentheses', relation: 'similar_to', pattern: 'build strings one character at a time' },
  ],
  code: `def screen_sequence(target):
    screen = []
    current = ""
    # each step appends one character, and the string after each step is recorded
    for ch in target:
        current += ch
        screen.append(current)
    return screen
`,
  commonChanges: [
    { name: 'Operations', text: 'Add a delete step; the recorded sequence then needs a pop or a reset.' },
  ],
  patterns: [
    { name: 'Record each state', text: 'Store the string after every operation to replay the sequence.' },
  ],
};
