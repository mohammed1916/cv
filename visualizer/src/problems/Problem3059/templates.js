// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Placeholder fields: similarProblems and commonChanges are empty until authored; patterns uses the meta description.
const CODE = "import pandas as pd\n\ndef com_domain_counts(emails):\n    lowered = emails[\"email\"].str.lower()\n    kept = lowered[lowered.str.match(r\"^[^@]+@[^@]+\\\\.com$\")]\n    domains = kept.str.split(\"@\").str[1]\n    return domains.value_counts().rename_axis(\"domain\").reset_index(name=\"cnt\").sort_values(\"domain\")";

export const template = {
  category: "Database",
  pattern: "Database + SQL",
  templateName: "find-all-unique-email-domains",
  title: "Find All Unique Email Domains",
  similarProblems: [],
  code: CODE,
  commonChanges: [],
  patterns: [{ name: 'Core idea', text: "SQL teaching model. Take the lower-cased domain after the @, keep the domains that end in .com, and count the rows for each domain." }],
};
