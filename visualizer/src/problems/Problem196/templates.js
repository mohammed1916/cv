// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm'

const SIMILAR = [
  { number: 182, title: "Duplicate Emails", relation: 'variation_of', pattern: "find emails that repeat" },
  { number: 175, title: "Combine Two Tables", relation: 'similar_to', pattern: "joining a table with another" },
  { number: 181, title: "Employees Earning More Than Their Managers", relation: 'similar_to', pattern: "self join comparing two rows" },
]

export const template = {
  category: "SQL",
  pattern: "Self join delete",
  templateName: "delete-by-self-join",
  title: "Delete duplicate emails",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Keep rule", text: "Use MAX(id) or the latest date to keep a different row." },
    { name: "Window version", text: "ROW_NUMBER partitioned by email can mark the rows to delete." },
  ],
  patterns: [
    { name: "Self join", text: "Join the table to itself on equal email and larger id." },
    { name: "Group minimum", text: "A subquery with MIN(id) per email gives the ids to keep." },
  ],
}
