// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// No close LeetCode match exists for the clock addition, so these are two general patterns.

const CODE = `def delayed_arrival(arrival_time, delayed_time):
    total = arrival_time + delayed_time
    return total % 24                # the clock wraps after 24 hours
`;

const SIMILAR = [
  { number: 1344, title: 'Angle Between Hands of a Clock', relation: 'general_pattern', pattern: 'clock arithmetic' },
  { number: 1185, title: 'Day of the Week', relation: 'general_pattern', pattern: 'wrap values with a remainder' },
];

export const template = {
  category: 'Math',
  pattern: 'Clock arithmetic with a remainder',
  templateName: 'modular-clock-add',
  title: 'Arrival hour after a delay on a 24-hour clock',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Period', text: 'Change the modulus to the period of the clock or cycle.' },
    { name: 'Zero versus full', text: 'Decide whether the wrapped value of zero is written as 0 or as the full period.' },
    { name: 'Negative shifts', text: 'Add the period before taking the remainder to keep the result positive.' },
  ],
  patterns: [
    { name: 'Remainder wraps', text: 'The remainder gives the position after the wrap.' },
    { name: 'One addition', text: 'The whole problem is one sum and one remainder.' },
    { name: 'Check the range', text: 'Inputs are bounded, so the answer is always within the period.' },
  ],
};
