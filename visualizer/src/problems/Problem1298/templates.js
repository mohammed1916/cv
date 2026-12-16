// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Graph",
  pattern: "Search with keys",
  templateName: "problem1298-main",
  title: "Maximum Candies You Can Get from Boxes",
  similarProblems: [
    {
      "number": 841,
      "title": "Keys and Rooms",
      "relation": "similar_to",
      "pattern": "search with keys"
    },
    {
      "number": 1306,
      "title": "Jump Game III",
      "relation": "similar_to",
      "pattern": "reachability search"
    }
  ],
  code: python,
  commonChanges: [
    { name: "Costed steps", text: "Add a cost when opening a box and search by lowest cost." },
    { name: "Count boxes", text: "Count opened boxes rather than candies." },
  ],
  patterns: [
    { name: "Queue of openable boxes", text: "A box is added once it is open or once its key appears." },
    { name: "Wait for a key", text: "Hold locked boxes until the key is found." },
  ],
};
