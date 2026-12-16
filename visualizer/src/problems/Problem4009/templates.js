import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not listed yet; the pattern is the core idea from the problem's own description.

export const template = {
  category: "Greedy",
  pattern: "Greedy approach",
  templateName: "minimum-possible-maximum-waiting-time",
  title: "Minimum Possible Maximum Waiting Time",
  similarProblems: [
    { number: 1882, title: "Process Tasks Using Servers", relation: "similar_to", pattern: "assign jobs in order to the available resource and track when it is free" },
    { number: 1834, title: "Single-Threaded CPU", relation: "similar_to", pattern: "schedule jobs in order and measure how long each one waits" },
  ],
  code: python,
  commonChanges: [
    { name: "More dispensers", text: "Add one remaining-fuel and one busy slot per dispenser, so the state grows with their count." },
    { name: "Different objective", text: "To minimise total wait instead of the longest wait, add waits in place of taking the maximum." },
    { name: "Prune states", text: "Keep only the best longest-wait for each state so each layer stays small." },
  ],
  patterns: [
    { name: "Layer by car", text: "Process cars one at a time and keep every reachable state with its best longest wait." },
    { name: "Serve as many as possible", text: "Stop at the first car with no legal state; the answer comes from the last non-empty layer." },
    { name: "First car fails", text: "If no layer was produced, return -1." },
  ],
};
