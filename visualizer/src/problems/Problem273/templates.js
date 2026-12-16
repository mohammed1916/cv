// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm'

const SIMILAR = [
  { number: 12, title: "Integer to Roman", relation: 'variation_of', pattern: "numbers to text by rules" },
  { number: 13, title: "Roman to Integer", relation: 'similar_to', pattern: "text and number conversion" },
  { number: 8, title: "String to Integer (atoi)", relation: 'similar_to', pattern: "parsing numbers" },
]

export const template = {
  category: "String",
  pattern: "Chunks of three digits",
  templateName: "three-digit-chunks",
  title: "Integer to English words",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Scale", text: "Add scales for billions and beyond." },
    { name: "Language", text: "Change the word tables for another language." },
  ],
  patterns: [
    { name: "Skip empty chunks", text: "Do not print a scale word for a zero chunk." },
    { name: "Helper", text: "A helper turns 0 to 999 into words." },
  ],
}
