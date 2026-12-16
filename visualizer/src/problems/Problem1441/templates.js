// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Simulate operations from a stream.
import { python } from './algorithm';

const SIMILAR = [
  { number: 946, title: "Validate Stack Sequences", relation: 'similar_to', pattern: "simulating push and pop order" },
  { number: 155, title: "Min Stack", relation: 'similar_to', pattern: "stack operations recorded in order" },
  { number: 1047, title: "Remove All Adjacent Duplicates In String", relation: 'similar_to', pattern: "a stack processed over a stream" },
];

export const template = {
  category: "Stack",
  pattern: "Simulate operations from a stream",
  templateName: "stack-stream-sim",
  title: "Build an Array With Stack Operations",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Skip pops", text: "Return only the pushes when the pop count is not needed." },
    { name: "Different stream", text: "Change the source stream or its start value." },
  ],
  patterns: [
    { name: "Two pointers", text: "One pointer walks the stream, one walks the target." },
    { name: "Operation list", text: "The answer is the sequence of operations, not the stack." },
  ],
};
