// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share the named pattern.
import { python } from './algorithm';

export const template = {
  "category": "Design",
  "pattern": "Deque body with set",
  "templateName": "design-snake-game",
  "title": "Design Snake Game",
  "similarProblems": [
    {
      "number": 622,
      "title": "Design Circular Queue",
      "relation": "similar_to",
      "pattern": "deque body with set"
    },
    {
      "number": 146,
      "title": "LRU Cache",
      "relation": "similar_to",
      "pattern": "deque body with set"
    },
    {
      "number": 706,
      "title": "Design HashMap",
      "relation": "similar_to",
      "pattern": "deque body with set"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Walls",
      "text": "Wrap around the board instead of ending on a wall."
    },
    {
      "name": "Speed",
      "text": "Change the number of cells moved per step."
    }
  ],
  "patterns": [
    {
      "name": "Deque and set",
      "text": "The deque keeps order, the set answers collisions."
    },
    {
      "name": "Grow on food",
      "text": "Skip removing the tail when the head lands on food."
    }
  ]
};
