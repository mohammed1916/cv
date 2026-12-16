// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are nearby problems that use the same kind of method; changes show how the method moves when the rule moves.
const CODE = `def max_bottles_drunk(full, exchange):
    drunk = 0
    empty = 0
    while full > 0:
        drunk += full          # drink every full bottle
        empty += full
        full = 0
        if empty >= exchange:  # trade empties for one full bottle, cost rises by one
            full = 1
            empty -= exchange
            exchange += 1
    return drunk
`;

export const template = {
  category: 'Simulation',
  pattern: 'Drink and exchange loop',
  templateName: 'drink-exchange-simulation',
  title: 'Water bottles II',
  similarProblems: [
    { number: 1518, title: 'Water Bottles', relation: 'similar_to', pattern: 'drink and exchange empties' },
    { number: 1716, title: 'Calculate Money in Leetcode Bank', relation: 'similar_to', pattern: 'simulate a loop with a changing step' },
  ],
  code: CODE,
  commonChanges: [
    { name: 'Fixed cost', text: 'With a fixed exchange cost, the loop is simple division.' },
    { name: 'Cost growth', text: 'Changing how the cost grows alters when the loop ends.' },
  ],
  patterns: [
    { name: 'Drink all full', text: 'Add all full bottles to the total drunk.' },
    { name: 'Exchange while possible', text: 'While empties cover the cost, trade, drink, and raise the cost by one.' },
  ],
};
