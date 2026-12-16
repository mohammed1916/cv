// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm'

const SIMILAR = [
  { number: 15, title: "3Sum", relation: 'variation_of', pattern: "fix one index and use two pointers" },
  { number: 16, title: "3Sum Closest", relation: 'similar_to', pattern: "closest sum with pointers" },
  { number: 611, title: "Valid Triangle Number", relation: 'similar_to', pattern: "count triples after sorting" },
]

export const template = {
  category: "Two Pointers",
  pattern: "Sort then two pointers",
  templateName: "three-sum-counting",
  title: "3Sum smaller",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Counting", text: "Add right minus left when the sum is below target." },
    { name: "Exact", text: "Use the same loop but compare equal for 3Sum." },
  ],
  patterns: [
    { name: "Sort first", text: "Sorting lets a pointer move decide a whole range." },
    { name: "Skip nothing", text: "Duplicates are separate triples, so no skipping." },
  ],
}
