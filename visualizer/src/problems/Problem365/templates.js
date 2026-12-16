// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share the named pattern.
import { python } from './algorithm';

export const template = {
  "category": "Math",
  "pattern": "Bezout and gcd",
  "templateName": "water-and-jug-problem",
  "title": "Water and Jug Problem",
  "similarProblems": [
    {
      "number": 1250,
      "title": "Check If It Is a Good Array",
      "relation": "similar_to",
      "pattern": "bezout and gcd"
    },
    {
      "number": 1071,
      "title": "Greatest Common Divisor of Strings",
      "relation": "similar_to",
      "pattern": "bezout and gcd"
    },
    {
      "number": 1979,
      "title": "Find Greatest Common Divisor of Array",
      "relation": "similar_to",
      "pattern": "bezout and gcd"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Search",
      "text": "Run a breadth-first search over states to get the move sequence."
    },
    {
      "name": "Jugs",
      "text": "Extend to more jugs with a gcd of all capacities."
    }
  ],
  "patterns": [
    {
      "name": "gcd divides target",
      "text": "Only multiples of the gcd are reachable."
    },
    {
      "name": "Capacity limit",
      "text": "The target cannot exceed the sum of capacities."
    }
  ]
};
