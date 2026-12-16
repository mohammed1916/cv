// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm'

const SIMILAR = [
  { number: 163, title: "Missing Ranges", relation: 'variation_of', pattern: "gaps between runs" },
  { number: 56, title: "Merge Intervals", relation: 'similar_to', pattern: "merging adjacent spans" },
  { number: 352, title: "Data Stream as Disjoint Intervals", relation: 'similar_to', pattern: "maintaining ranges" },
]

export const template = {
  category: "Array",
  pattern: "Run detection",
  templateName: "consecutive-runs",
  title: "Summary ranges",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Gaps", text: "Output the gaps instead of the runs." },
    { name: "Unsorted", text: "Sort or use a set first if the input order is not guaranteed." },
  ],
  patterns: [
    { name: "Start and end", text: "Hold the start of the run and compare each next value to the previous." },
    { name: "Flush last", text: "Close the last open range after the loop." },
  ],
}
