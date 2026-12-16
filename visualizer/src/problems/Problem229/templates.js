// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm'

const SIMILAR = [
  { number: 169, title: "Majority Element", relation: 'variation_of', pattern: "single candidate version" },
  { number: 1150, title: "Check If a Number Is Majority Element in a Sorted Array", relation: 'similar_to', pattern: "majority via counting" },
]

export const template = {
  category: "Array",
  pattern: "Two-candidate vote",
  templateName: "boyer-moore-two",
  title: "Majority element II",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Threshold", text: "For n/k use k minus one candidates." },
    { name: "Counting", text: "A hash map gives a simpler solution with extra space." },
  ],
  patterns: [
    { name: "Cancel in threes", text: "Decrease both counters when a third distinct value appears." },
    { name: "Verify", text: "The vote only finds candidates, so a second pass counts them." },
  ],
}
