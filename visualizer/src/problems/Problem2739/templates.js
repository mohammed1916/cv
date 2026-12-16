// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Placeholder fields: similarProblems and commonChanges are empty until authored; patterns uses the meta description.
const CODE = "def total_distance(mainTank, additionalTank):\n    distance = 0\n    while mainTank >= 5:\n        mainTank -= 5\n        distance += 50\n        if additionalTank > 0:\n            additionalTank -= 1\n            mainTank += 1\n    return distance + 10 * mainTank\n";

export const template = {
  category: "General",
  pattern: "General",
  templateName: "total-distance-traveled",
  title: "Total Distance Traveled",
  similarProblems: [
    // Only loose matches exist: both are plain simulations of an exchange rule.
    { number: 1518, title: 'Water Bottles', relation: 'similar_to', pattern: 'simulate consuming a resource and refilling by a fixed exchange rule' },
    { number: 1716, title: 'Calculate Money in Leetcode Bank', relation: 'similar_to', pattern: 'simulate by fixed-size chunks with a changing amount' },
  ],
  code: CODE,
  commonChanges: [
    { name: 'Chunk size', text: 'Change the number of units burned before each refill, which changes the loop step.' },
    { name: 'Closed form', text: 'Replace the loop with a formula using the chunk count, capped by what the second tank can supply.' },
  ],
  patterns: [{ name: 'Core idea', text: "Burn fuel in chunks of five liters, topping up the main tank from the auxiliary tank after each chunk." }],
};
