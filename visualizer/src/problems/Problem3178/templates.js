// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 2582, title: "Pass the Pillow", relation: "similar_to", pattern: "a token bounces along a line of people" },
  { number: 1823, title: "Find the Winner of the Circular Game", relation: "similar_to", pattern: "position moves around a circle" },
];

const CODE = "def ball_holder(n, k):\n    child = 0\n    direction = 1\n    for _ in range(k):\n        child += direction\n        if child == 0 or child == n - 1:\n            direction = -direction\n    return child\n";

export const template = {
  category: "Simulation",
  pattern: "Bounce with modulo",
  templateName: "bounce-modulo",
  title: "Find the Child Who Has the Ball After K Seconds",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Period", text: "Use the period 2(n-1) to reduce k before walking, so a large k costs nothing extra." },
    { name: "Different start", text: "Start from another child or direction by shifting the position and flipping the direction." },
    { name: "Wrap instead", text: "If the ball wrapped from the last child to the first, use modulo n with no bounce." },
  ],
  patterns: [
    { name: "Bounce at ends", text: "Reverse the direction when the ball reaches either end." },
    { name: "Period of motion", text: "The position repeats every 2(n-1) seconds." },
    { name: "Reduce first", text: "Take k modulo the period, then walk or use the closed form." },
  ],
};
