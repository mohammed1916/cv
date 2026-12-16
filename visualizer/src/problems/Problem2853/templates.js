// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: max minus min per group. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 176, title: "Second Highest Salary", relation: "similar_to", pattern: "ranking inside a single table" },
  { number: 185, title: "Department Top Three Salaries", relation: "similar_to", pattern: "group then rank" },
];

const CODE = "import pandas as pd\n\ndef highest_salaries_difference(salaries):\n    pair = salaries[salaries[\"department\"].isin([\"Marketing\", \"Engineering\"])]\n    top_pay = pair.groupby(\"department\", as_index=False)[\"salary\"].max()\n    marketing = top_pay.loc[top_pay[\"department\"] == \"Marketing\", \"salary\"].item()\n    engineering = top_pay.loc[top_pay[\"department\"] == \"Engineering\", \"salary\"].item()\n    return pd.DataFrame({\"salary_difference\": [abs(marketing - engineering)]})\n";

export const template = {
  category: "Database",
  pattern: "Max minus min per group",
  templateName: "max-minus-min-group",
  title: "Highest Salaries Difference",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Group", text: "Each department is a separate group." },
    { name: "Difference", text: "The highest and lowest salary difference is reported." },
    { name: "Equal salaries", text: "Equal salaries give zero difference." },
  ],
  patterns: [
    { name: "Aggregate per group", text: "Compute max and min per department." },
    { name: "Subtract", text: "Difference is the max minus the min." },
  ],
};
