// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 855, title: "Exam Room", relation: 'similar_to', pattern: "choose the seat with the largest gap" },
  { number: 605, title: "Can Place Flowers", relation: 'similar_to', pattern: "check empty stretches in a row" },
];

export const template = {
  category: "Array",
  pattern: "Largest gap between ones",
  templateName: "maximize-distance-to-closest-person",
  title: "Maximize Distance to Closest Person",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "End gaps", text: "Edge gaps count fully; inner gaps count half." },
    { name: "Output", text: "Return the distance or the seat." },
  ],
  patterns: [
    { name: "Scan gaps", text: "Track the last taken seat as you scan." },
    { name: "Ends separately", text: "Handle the leading and trailing empty runs separately." },
  ],
};
