// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the greedy exchange simulation: drink full bottles, then trade empties for full ones with a cost that rises each time.

const SIMILAR = [
  { number: 1518, title: 'Water Bottles', relation: 'similar_to', pattern: 'drink and exchange empties in a loop' },
];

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
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Exchange cost', text: 'Change how the cost grows after each exchange.' },
    { name: 'Exchange count', text: 'Allow more than one exchange per step when the rule permits.' },
  ],
  patterns: [
    { name: 'Simulate rounds', text: 'Each round drinks, then tries to exchange.' },
    { name: 'Rising cost', text: 'Raising the exchange cost limits how many trades happen.' },
  ],
};
