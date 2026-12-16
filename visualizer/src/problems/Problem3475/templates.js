// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: pattern search in a dna string. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 28, title: "Find the Index of the First Occurrence in a String", relation: "similar_to", pattern: "pattern match in a string" },
  { number: 214, title: "Shortest Palindrome", relation: "similar_to", pattern: "prefix matching" },
];

const CODE = "def dna_flags(samples):\n    seq = samples[\"dna_sequence\"]\n    out = samples[[\"sample_id\"]].copy()\n    out[\"starts_with_atg\"] = seq.str.startswith(\"ATG\").astype(int)\n    out[\"ends_with_stop\"] = seq.str.contains(r\"(TAA|TAG|TGA)$\", regex=True).astype(int)\n    out[\"has_run\"] = seq.str.contains(r\"(A{3}|C{3}|G{3}|T{3})\", regex=True).astype(int)\n    return out.sort_values(\"sample_id\")\n";

export const template = {
  category: "String",
  pattern: "Pattern search in a DNA string",
  templateName: "dna-pattern-search",
  title: "DNA Pattern Recognition",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Pattern", text: "A pattern may contain wildcards." },
    { name: "Match", text: "Each position must match the pattern." },
    { name: "None", text: "If no match exists, the answer is empty." },
  ],
  patterns: [
    { name: "Slide the pattern", text: "Check each start position." },
    { name: "Compare each letter", text: "Mismatches end the attempt early." },
  ],
};
