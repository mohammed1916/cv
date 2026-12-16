// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Math and randomness",
  pattern: "Scaled polar sampling",
  templateName: "scaled-polar-sampling",
  title: "Random point in a circle",
  similarProblems: [
    { number: 497, title: "Random Point in Non-overlapping Rectangles", relation: 'similar_to', pattern: "scaled polar sampling" },
    { number: 470, title: "Implement Rand10() Using Rand7()", relation: 'similar_to', pattern: "scaled polar sampling" },
  ],
  code: python,
  commonChanges: [
    { name: "Shape", text: "For another shape, sample uniformly in a bounding box and reject outside points." },
    { name: "Center shift", text: "Add the center coordinates after sampling around the origin." },
  ],
  patterns: [
    { name: "Square root of area", text: "Area grows with radius squared, so take the square root of a uniform value." },
    { name: "Rejection sampling", text: "Sample a box and retry until the point lies inside the circle." },
  ],
};
