// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are nearby problems that use the same kind of method; changes show how the method moves when the rule moves.
const CODE = "import pandas as pd\n\ndef com_domain_counts(emails):\n    lowered = emails[\"email\"].str.lower()\n    kept = lowered[lowered.str.match(r\"^[^@]+@[^@]+\\\\.com$\")]\n    domains = kept.str.split(\"@\").str[1]\n    return domains.value_counts().rename_axis(\"domain\").reset_index(name=\"cnt\").sort_values(\"domain\")";

export const template = {
  category: "Database",
  pattern: 'Extract the domain, filter, then count',
  templateName: "find-all-unique-email-domains",
  title: "Find All Unique Email Domains",
  similarProblems: [
    { number: 182, title: 'Duplicate Emails', relation: 'similar_to', pattern: 'group email rows and count them' },
    { number: 1517, title: 'Find Users With Valid E-Mails', relation: 'similar_to', pattern: 'pattern test on an email column' },
  ],
  code: CODE,
  commonChanges: [
    { name: 'Other suffix', text: 'Change the filter on the domain ending to count a different top-level domain.' },
    { name: 'Case rule', text: 'Skipping the lower-casing treats different capital letters as separate domains.' },
  ],
  patterns: [
    { name: 'Cut at the @', text: 'The domain is the text after the at-sign.' },
    { name: 'Filter then count', text: 'Keep domains ending in .com and count rows per domain.' },
  ],
};
