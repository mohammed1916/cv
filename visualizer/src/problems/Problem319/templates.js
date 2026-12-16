// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share the named pattern.
import { python } from './algorithm';

export const template = {
  "category": "Math",
  "pattern": "Odd divisor count means square",
  "templateName": "bulb-switcher",
  "title": "Bulb Switcher",
  "similarProblems": [
    {
      "number": 672,
      "title": "Bulb Switcher II",
      "relation": "similar_to",
      "pattern": "odd divisor count means square"
    },
    {
      "number": 1375,
      "title": "Bulb Switcher III",
      "relation": "similar_to",
      "pattern": "odd divisor count means square"
    },
    {
      "number": 367,
      "title": "Valid Perfect Square",
      "relation": "similar_to",
      "pattern": "odd divisor count means square"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Toggle rule",
      "text": "Change the rounds to count divisors in another pattern."
    },
    {
      "name": "Large n",
      "text": "Use integer square root instead of simulating."
    }
  ],
  "patterns": [
    {
      "name": "Divisor pairs",
      "text": "Divisors pair up, except the square root of a perfect square."
    },
    {
      "name": "Closed form",
      "text": "The answer is the floor of the square root of n."
    }
  ]
};
