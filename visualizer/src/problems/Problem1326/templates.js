// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Greedy",
  pattern: "Farthest reach",
  templateName: "problem1326-farthest-reach",
  title: "Minimum Number of Taps to Open to Water a Garden",
  similarProblems: [
    { number: 45, title: "Jump Game II", relation: 'similar_to', pattern: "farthest reach per step" },
    { number: 55, title: "Jump Game", relation: 'similar_to', pattern: "reachability" },
    { number: 1024, title: "Video Stitching", relation: 'similar_to', pattern: "cover an interval with segments" },
  ],
  code: python,
  commonChanges: [
    { name: "Intervals", text: "Each tap covers [i - r, i + r], clipped to the garden." },
    { name: "Impossible", text: "If no tap extends the reach, return -1." },
  ],
  patterns: [
    { name: "Reach array", text: "For each start keep the farthest end." },
    { name: "Step-by-step cover", text: "Open a tap when the current reach ends." },
  ],
};
