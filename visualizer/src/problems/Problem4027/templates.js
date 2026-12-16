// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: elevator requests in order. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 1, title: "Two Sum", relation: "similar_to", pattern: "lookup of values" },
  { number: 621, title: "Task Scheduler", relation: "similar_to", pattern: "processing in a schedule" },
];

const CODE = "def earliest_finish(start, requests):\n    n = len(requests)\n    INF = float('inf')\n    full = (1 << n) - 1\n";

export const template = {
  category: "Simulation",
  pattern: "Elevator requests in order",
  templateName: "elevator-requests-order",
  title: "Elevator Requests III",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Request", text: "A request asks the elevator to visit a floor." },
    { name: "Direction", text: "The elevator moves up or down." },
    { name: "Order", text: "Requests are served in order." },
  ],
  patterns: [
    { name: "Simulate moves", text: "Step the elevator through requests." },
    { name: "Track floor and queue", text: "Keep the current floor and pending stops." },
  ],
};
