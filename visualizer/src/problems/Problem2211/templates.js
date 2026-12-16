// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 735, title: "Asteroid Collision", relation: 'similar_to', pattern: "simulate moving objects meeting" },
  { number: 853, title: "Car Fleet", relation: 'similar_to', pattern: "cars that catch up with each other" },
  { number: 2751, title: "Robot Collisions", relation: 'similar_to', pattern: "ordered collisions of moving items" },
];

export const template = {
  category: "Greedy",
  pattern: "Strip free cars and count the rest",
  templateName: "count-collisions-on-a-road",
  title: "Count Collisions on a Road",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Speeds", text: "With different speeds, use a stack and compare strengths." },
    { name: "Count survivors", text: "Count what remains instead of collisions." },
  ],
  patterns: [
    { name: "Free cars leave", text: "Left-movers at the start and right-movers at the end never collide." },
    { name: "Others collide", text: "Every remaining moving car causes exactly one collision." },
  ],
};
