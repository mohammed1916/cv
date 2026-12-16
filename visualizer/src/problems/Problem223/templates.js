// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm'

const SIMILAR = [
  { number: 836, title: "Rectangle Overlap", relation: 'variation_of', pattern: "overlap test on intervals" },
  { number: 850, title: "Rectangle Area II", relation: 'similar_to', pattern: "union of many rectangles" },
  { number: 593, title: "Valid Square", relation: 'similar_to', pattern: "coordinate geometry checks" },
]

export const template = {
  category: "Geometry",
  pattern: "Inclusion and exclusion",
  templateName: "overlap-subtract",
  title: "Rectangle area",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Overlap width", text: "Width is max of zero and min of right edges minus max of left edges." },
    { name: "More shapes", text: "Many rectangles need a sweep line instead of one subtraction." },
  ],
  patterns: [
    { name: "Clamp to zero", text: "Use max(0, ...) so separate rectangles give no overlap." },
    { name: "Axis by axis", text: "Treat x and y as two separate interval overlaps." },
  ],
}
