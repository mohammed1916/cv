// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm'

const SIMILAR = [
  { number: 357, title: "Count Numbers with Unique Digits", relation: 'variation_of', pattern: "counting by digit places" },
  { number: 902, title: "Numbers At Most N Given Digit Set", relation: 'similar_to', pattern: "digit counting under a bound" },
  { number: 600, title: "Non-negative Integers without Consecutive Ones", relation: 'similar_to', pattern: "digit dynamic programming" },
]

export const template = {
  category: "Math",
  pattern: "Digit by digit counting",
  templateName: "digit-position-count",
  title: "Number of digit one",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Other digit", text: "For digits two to nine, the middle case compares against the digit." },
    { name: "Digit DP", text: "Memoise on position and tight flag for harder constraints." },
  ],
  patterns: [
    { name: "High, digit, low", text: "Split n around each place value." },
    { name: "Three cases", text: "The digit being zero, one, or larger gives three formulas." },
  ],
}
