// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: cursor over a history list. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 155, title: "Min Stack", relation: "similar_to", pattern: "auxiliary state kept in step with stored items" },
  { number: 146, title: "LRU Cache", relation: "similar_to", pattern: "ordered state updated on each request" },
  { number: 716, title: "Max Stack", relation: "similar_to", pattern: "stack with a second structure for the extreme" },
];

const CODE = "def browser_history(homepage, methods, args):\n";

export const template = {
  category: "Design",
  pattern: "Cursor over a history list",
  templateName: "history-cursor",
  title: "Design Browser History",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Visit", text: "A visit drops every page after the cursor and appends the new page." },
    { name: "Back and forward", text: "Moves clamp to the stored range of pages." },
    { name: "Cursor only", text: "Only one index moves; the list is never rebuilt." },
  ],
  patterns: [
    { name: "Truncate on write", text: "A new visit removes the stale tail in one step." },
    { name: "Clamp moves", text: "Clamp each step to the valid range of the list." },
  ],
};
