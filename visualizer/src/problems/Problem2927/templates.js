import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

export const template = {
  category: "Math",
  pattern: "Enumerate first child",
  templateName: "distribute-candies-among-children-iii",
  title: "Distribute Candies Among Children III",
  similarProblems: [
    { number: 2928, title: "Distribute Candies Among Children I", relation: "variation_of", pattern: "smaller limits, enumerate directly" },
    { number: 2929, title: "Distribute Candies Among Children II", relation: "variation_of", pattern: "same count with inclusion-exclusion" },
  ],
  code: python,
  commonChanges: [
    { name: "More children", text: "For more children, use inclusion-exclusion with more terms." },
    { name: "Different limit per child", text: "Give each child its own limit in the cap checks." },
  ],
  patterns: [
    { name: "Enumerate first child", text: "Loop over the first child's share and count the valid range for the other two in closed form." },
    { name: "Fix the first share", text: "For each first share, the second share has a band of valid values." },
    { name: "Band size", text: "The valid second shares go from max(0, rest - limit) up to min(limit, rest)." },
  ],
};
