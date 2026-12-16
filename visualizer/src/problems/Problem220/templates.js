// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm'

const SIMILAR = [
  { number: 219, title: "Contains Duplicate II", relation: 'variation_of', pattern: "index distance without value gap" },
  { number: 217, title: "Contains Duplicate", relation: 'similar_to', pattern: "base repeat check" },
  { number: 480, title: "Sliding Window Median", relation: 'similar_to', pattern: "ordered structure over a window" },
]

export const template = {
  category: "Sliding Window",
  pattern: "Bucketed window",
  templateName: "bucket-window",
  title: "Contains duplicate III",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Ordered set", text: "A sorted container with floor and ceiling queries replaces buckets." },
    { name: "Width", text: "Bucket width t plus one makes values in one bucket always close enough." },
  ],
  patterns: [
    { name: "Neighbour buckets", text: "Only the bucket before and after can hold a close value." },
    { name: "Evict old", text: "Remove the value that leaves the window each step." },
  ],
}
