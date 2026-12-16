// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 929, title: "Unique Email Addresses", relation: 'similar_to', pattern: "parse an email address" },
  { number: 468, title: "Validate IP Address", relation: 'similar_to', pattern: "classify a string by its format" },
];

export const template = {
  category: "String",
  pattern: "Parse then mask",
  templateName: "masking-personal-information",
  title: "Masking Personal Information",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Mask format", text: "Change how many characters stay visible." },
    { name: "Classify first", text: "Use the at sign to tell an email from a phone number." },
  ],
  patterns: [
    { name: "Strip non-digits", text: "For phones, keep only digits before formatting." },
    { name: "Fixed pattern", text: "Mask with a fixed number of stars for the hidden part." },
  ],
};
