// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: 'General',
  pattern: "Process in order, jump over the cooldown",
  templateName: 'task-scheduler-ii',
  title: 'Task Scheduler II',
  similarProblems: [
    { number: 621, title: "Task Scheduler", relation: "similar_to", pattern: "enforce a cooldown between equal tasks" },
    { number: 358, title: "Rearrange String k Distance Apart", relation: "similar_to", pattern: "keep the last position of each item" },
  ],
  code: python,
  commonChanges: [
    { name: "Per-task wait", text: "A different gap for each task type means storing the gap beside the last day." },
    { name: "Reorder allowed", text: "If tasks may be reordered, switch to a greedy over the most frequent type." },
  ],
  patterns: [
    { name: "Last day map", text: "Store the day each task type last ran." },
    { name: "Jump the clock", text: "If today is too early, move the day forward to last plus gap plus one." },
  ],
};
