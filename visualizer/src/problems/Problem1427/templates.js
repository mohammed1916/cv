// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Net rotation offset.
import { python } from './algorithm';

const SIMILAR = [
  { number: 189, title: "Rotate Array", relation: 'similar_to', pattern: "rotate by an offset taken modulo length" },
  { number: 796, title: "Rotate String", relation: 'similar_to', pattern: "a rotation as a slice of the doubled string" },
  { number: 61, title: "Rotate List", relation: 'similar_to', pattern: "rotation by a wrapped count" },
];

export const template = {
  category: "String",
  pattern: "Net rotation offset",
  templateName: "net-rotation",
  title: "Perform String Shifts",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Direction sign", text: "Swap which direction is positive and reverse the final slice." },
    { name: "Rotate a list", text: "Slice a list of items in place of a string." },
  ],
  patterns: [
    { name: "Combine first", text: "Merge all shifts into one number before touching the data." },
    { name: "Modulo wrap", text: "Reduce the offset by the length so it stays in range." },
  ],
};
