// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is this problem's own solution; similar problems share its core pattern.
import { python } from './algorithm';

export const template = {
  "category": "Stack",
  "pattern": "Nested list parser",
  "templateName": "problem385-mini-parser",
  "title": "Mini Parser",
  "similarProblems": [
    {
      "number": 394,
      "title": "Decode String",
      "relation": "similar_to",
      "pattern": "stack of partial results"
    },
    {
      "number": 224,
      "title": "Basic Calculator",
      "relation": "similar_to",
      "pattern": "stack across nested brackets"
    },
    {
      "number": 341,
      "title": "Flatten Nested List Iterator",
      "relation": "similar_to",
      "pattern": "traverse the same nested structure"
    }
  ],
  "code": python,
  "commonChanges": [
    {
      "name": "Recursive descent",
      "text": "Replace the stack with recursion; the logic is the same."
    },
    {
      "name": "Other tokens",
      "text": "Add quotes or whitespace handling to the number reader."
    }
  ],
  "patterns": [
    {
      "name": "Stack of open lists",
      "text": "The top of the stack is the list currently being filled."
    },
    {
      "name": "Flush the number",
      "text": "Finish a number at a comma or closing bracket."
    }
  ]
};
