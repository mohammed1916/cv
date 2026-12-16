import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "Greedy",
  pattern: "Greedy approach",
  templateName: "eat-pizzas",
  title: "Eat Pizzas!",
  similarProblems: [
    { number: 1561, title: 'Maximum Number of Coins You Can Get', relation: 'similar_to', pattern: 'sort and take alternating values' },
    { number: 3627, title: 'Maximum Median Sum of Subsequences of Size 3', relation: 'similar_to', pattern: 'greedy on sorted values' },
  ],
  code: python,
  commonChanges: [
    { name: 'Take the lighter one', text: 'If a day takes the lighter pizza, adjust the pick from the sorted end.' },
    { name: 'More pizzas per day', text: 'For a bigger group, change how many are dropped from the top and bottom.' },
    { name: 'Odd count', text: 'Count how many odd and even days exist before choosing the pointers.' },
  ],
  patterns: [{ name: "Eat Pizzas!", text: "Sort the pizzas by weight, let odd days take the heaviest remaining pizza and let even days discard one and take the next." }],
};
