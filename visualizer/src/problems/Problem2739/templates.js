// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Placeholder fields: similarProblems and commonChanges are empty until authored; patterns uses the meta description.
const CODE = "def total_distance(mainTank, additionalTank):\n    distance = 0\n    while mainTank >= 5:\n        mainTank -= 5\n        distance += 50\n        if additionalTank > 0:\n            additionalTank -= 1\n            mainTank += 1\n    return distance + 10 * mainTank\n";

export const template = {
  category: "General",
  pattern: "General",
  templateName: "total-distance-traveled",
  title: "Total Distance Traveled",
  similarProblems: [],
  code: CODE,
  commonChanges: [],
  patterns: [{ name: 'Core idea', text: "Burn fuel in chunks of five liters, topping up the main tank from the auxiliary tank after each chunk." }],
};
