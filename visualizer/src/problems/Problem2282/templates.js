// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

export const template = {
  category: 'Array',
  pattern: 'Monotonic stacks along rows and columns',
  templateName: 'approach-monotonic-stacks-along-rows-and-columns',
  title: 'Number of People That Can Be Seen in a Grid',
  similarProblems: [
    { number: 1944, title: "Number of Visible People in a Queue", relation: "similar_to", pattern: "monotonic stack counts who is seen before a taller person" },
    { number: 739, title: "Daily Temperatures", relation: "similar_to", pattern: "monotonic stack for the next bigger value" },
  ],
  code: SOLUTION,
  commonChanges: [
    { name: "Strict versus equal", text: "Decide whether an equal-height person blocks the view; that changes which side of the stack pops." },
    { name: "Both directions", text: "Run the sweep to the right along rows and downward along columns, then add the counts." },
  ],
  patterns: [
    { name: "Stack per line", text: "Process each row and each column on its own with a stack of decreasing heights." },
    { name: "Count pops and one", text: "A person sees every shorter one they pop, plus the first taller one left on the stack." },
  ],
};
