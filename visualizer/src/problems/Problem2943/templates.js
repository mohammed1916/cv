import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

export const template = {
  category: 'Greedy',
  pattern: 'Longest consecutive bar run',
  templateName: 'problem2943-main',
  title: 'Maximize Area of Square Hole in Grid',
  similarProblems: [
    { number: 2975, title: "Maximum Square Area by Removing Fences From a Field", relation: "similar_to", pattern: "largest equal gap on both axes" },
    { number: 128, title: "Longest Consecutive Sequence", relation: "similar_to", pattern: "longest run of consecutive values" },
    { number: 1465, title: "Maximum Area of a Piece of Cake After Horizontal and Vertical Cuts", relation: "similar_to", pattern: "largest gap on each axis" },
  ],
  code: python,
  commonChanges: [
    { name: "Rectangle not square", text: "If a rectangle is allowed, multiply the two longest runs instead of taking the smaller." },
    { name: "Fences wrap", text: "If outer bars cannot be removed, ignore them when counting runs." },
  ],
  patterns: [
    { name: "Longest consecutive bar run", text: "Sort each set of bars and take the longest run of consecutive positions; the side is the smaller run plus one." },
    { name: "Run of removable bars", text: "Sort the removable bars and find the longest consecutive run on each axis." },
    { name: "Hole size", text: "A run of r bars gives a hole of side r + 1." },
  ],
};
