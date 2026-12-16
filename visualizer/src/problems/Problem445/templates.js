// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share its core pattern.
import { python } from './algorithm';

export const template = {
  "category": "LinkedList",
  "pattern": "Stacks for digits",
  "templateName": "problem445-add-two-numbers-ii",
  "title": "Add Two Numbers II",
  "similarProblems": [
    {
      "number": 2,
      "title": "Add Two Numbers",
      "relation": "variation_of",
      "pattern": "same addition with the least significant digit first"
    },
    {
      "number": 206,
      "title": "Reverse Linked List",
      "relation": "similar_to",
      "pattern": "reverse to process from the end"
    },
    {
      "number": 415,
      "title": "Add Strings",
      "relation": "similar_to",
      "pattern": "digit addition with a carry"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "No stack",
      "text": "Reverse each list first, add, and reverse the result."
    },
    {
      "name": "Build front",
      "text": "Insert each sum digit at the head of the result list."
    }
  ],
  "patterns": [
    {
      "name": "Stack reverses order",
      "text": "The last digits come off the stacks first."
    },
    {
      "name": "Prepend result",
      "text": "Add each digit node to the front."
    }
  ]
};
