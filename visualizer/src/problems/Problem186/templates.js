// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 151, title: "Reverse Words in a String", relation: "similar_to", pattern: "allow extra space" },
  { number: 557, title: "Reverse Words in a String III", relation: "similar_to", pattern: "reverse letters in each word" },
  { number: 189, title: "Rotate Array", relation: "similar_to", pattern: "reverse parts of an array in place" },
];

export const template = {
  category: "Two pointers",
  pattern: "Reverse twice",
  templateName: "reverse-twice",
  title: "Reverse Words in a String II",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Separators", text: "Change the space test to another word separator." },
    { name: "Rotation", text: "Reversing two parts then the whole array rotates it." },
  ],
  patterns: [
    { name: "Whole then parts", text: "Reversing the whole array flips both word order and letters." },
    { name: "Per-word reverse", text: "Reversing each word restores its letters." },
  ],
};
