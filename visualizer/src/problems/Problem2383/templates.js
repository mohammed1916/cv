// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: 'Greedy',
  pattern: 'Greedy sum of needs',
  templateName: 'problem2383-main',
  title: 'Minimum Hours of Training to Win a Competition',
  similarProblems: [
    { number: 1413, title: "Minimum Value to Get Positive Step by Step Sum", relation: "similar_to", pattern: "track how much more is needed along a running total" },
    { number: 134, title: "Gas Station", relation: "similar_to", pattern: "greedy running balance" },
  ],
  code: python,
  commonChanges: [
    { name: "Order irrelevant", text: "The total energy needed does not depend on order, only experience does." },
    { name: "Extra caps", text: "Add a cap on training time if each kind has a limit." },
  ],
  patterns: [
    { name: "Energy once", text: "Energy training equals total opponents energy plus one minus initial." },
    { name: "Experience step by step", text: "Before each fight, top up experience if it is not strictly higher." },
  ],
};
