// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm'

const SIMILAR = [
  { number: 175, title: "Combine Two Tables", relation: 'variation_of', pattern: "joining two tables" },
  { number: 181, title: "Employees Earning More Than Their Managers", relation: 'similar_to', pattern: "join with a condition" },
  { number: 570, title: "Managers with at Least 5 Direct Reports", relation: 'similar_to', pattern: "group and filter" },
]

export const template = {
  category: "SQL",
  pattern: "Filter, group and ratio",
  templateName: "filter-group-ratio",
  title: "Trips and users",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Join", text: "Join both rider and driver to the users table." },
    { name: "Rate", text: "Divide cancelled by total per day and round." },
  ],
  patterns: [
    { name: "Filter banned", text: "Exclude rows where either side is banned." },
    { name: "Group by day", text: "Aggregate per request day." },
  ],
}
