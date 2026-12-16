// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share its core pattern.
import { python } from './algorithm';

export const template = {
  "category": "Math",
  "pattern": "Base counting",
  "templateName": "problem458-poor-pigs",
  "title": "Poor Pigs",
  "similarProblems": [
    {
      "number": 292,
      "title": "Nim Game",
      "relation": "similar_to",
      "pattern": "math reasoning over states"
    },
    {
      "number": 319,
      "title": "Bulb Switcher",
      "relation": "similar_to",
      "pattern": "math instead of simulation"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "States per pig",
      "text": "States = rounds + 1, because a pig can die in any round or survive."
    },
    {
      "name": "Time rounds",
      "text": "Rounds = minutesToTest divided by minutesToDie."
    }
  ],
  "patterns": [
    {
      "name": "Base (rounds + 1)",
      "text": "Each pig is one digit in that base."
    },
    {
      "name": "Cover all buckets",
      "text": "Find the smallest p with states^p at least buckets."
    }
  ]
};
