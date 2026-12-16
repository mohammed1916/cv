// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const CODE = `from collections import Counter

def minimum_pushes(word):
    ranked = sorted(Counter(word).values(), reverse=True)   # most used letters first
    total = 0
    for rank, freq in enumerate(ranked):
        presses = rank // 8 + 1                           # eight letters per press level
        total += freq * presses
    return total
`;

export const template = {
  category: 'Greedy',
  pattern: 'Frequency rank sets the cost',
  templateName: 'frequency-rank-cost',
  title: 'Fewest presses to type a word on a keypad',
  similarProblems: [
    { number: 3014, title: "Minimum Number of Pushes to Type Word I", relation: "variation_of", pattern: "smaller version with distinct letters" },
    { number: 1647, title: "Minimum Deletions to Make Character Frequencies Unique", relation: "similar_to", pattern: "letter frequency greedy" },
    { number: 451, title: "Sort Characters By Frequency", relation: "similar_to", pattern: "sort letters by count" },
  ],
  code: CODE,
  commonChanges: [
    { name: "Key size", text: "Change the eight to the number of letters each key holds." },
    { name: "Cost per level", text: "Change the press formula when levels cost more than one press." },
    { name: "Tie order", text: "Equal counts can be taken in any order without changing the total." },
  ],
  patterns: [
    { name: "Common letters cheapest", text: "Frequent letters should sit in the early, cheap slots." },
    { name: "Group by rank", text: "Each block of keys shares the same cost per press." },
    { name: "Count times cost", text: "The total is the sum of frequency times the cost of its slot." },
  ],
};
