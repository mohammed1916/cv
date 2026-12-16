// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 1010, title: "Pairs of Songs With Total Durations Divisible by 60", relation: "similar_to", pattern: "count pairs by remainder class" },
  { number: 3185, title: "Count Pairs That Form a Complete Day II", relation: "similar_to", pattern: "same rule with larger input" },
];

const CODE = `from collections import Counter

def count_complete_day_pairs(hours):
    rem = Counter(h % 24 for h in hours)
    count = 0
    for r, c in rem.items():
        partner = (24 - r) % 24          # the remainder that completes a day
        if r < partner:
            count += c * rem.get(partner, 0)
        elif r == partner:
            count += c * (c - 1) // 2    # pairs inside the same class
    return count
`;

export const template = {
  category: 'Modular Arithmetic',
  pattern: 'Complement remainders',
  templateName: 'complement-remainder-pairs',
  title: 'Count pairs that form a complete day',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Period", text: "Change the modulus to the period in the statement." },
    { name: "Ordered pairs", text: "Count ordered pairs by multiplying class sizes without halving." },
    { name: "Different condition", text: "Use a different pair test, such as a sum equal to a multiple of the period." },
  ],
  patterns: [
    { name: "Complement class", text: "Each remainder pairs with one complement remainder." },
    { name: "Same class", text: "A remainder that is its own complement pairs within its group." },
  ],
};
