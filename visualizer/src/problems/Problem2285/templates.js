// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: 'General',
  pattern: 'Give the largest values to the cities with the most roads, since each city’s value is counted once per road it touches.',
  templateName: 'maximum-total-importance-of-roads',
  title: 'Maximum Total Importance of Roads',
  similarProblems: [
    { number: 997, title: "Find the Town Judge", relation: "similar_to", pattern: "count how many edges touch each node" },
    { number: 1710, title: "Maximum Units on a Truck", relation: "similar_to", pattern: "sort by value and give the best to the greatest need" },
  ],
  code: python,
  commonChanges: [
    { name: "Directed roads", text: "If roads are one way, count only the incoming or outgoing side the rule uses." },
    { name: "Minimum instead", text: "To minimize importance, give the largest values to the cities with the fewest roads." },
  ],
  patterns: [
    { name: "Degree counts", text: "Count roads per city, then sort cities by that count." },
    { name: "Weight by degree", text: "Sum each assigned value times its city degree." },
  ],
};
