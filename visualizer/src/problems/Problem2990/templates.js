// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const CODE = "def loan_pairs(loans):\n    wanted = loans[loans[\"loan_type\"].isin([\"Mortgage\", \"Refinance\"])]\n    counts = wanted.groupby(\"user_id\")[\"loan_type\"].nunique()\n    return counts[counts == 2].index.to_frame(index=False)\n";

export const template = {
  category: "Database",
  pattern: "Filter then group",
  templateName: "filter-then-group",
  title: "Loan Types",
  similarProblems: [
    { number: 1045, title: "Customers Who Bought All Products", relation: "similar_to", pattern: "keep users who have every required item" },
    { number: 1084, title: "Sales Analysis III", relation: "similar_to", pattern: "group condition with HAVING" },
  ],
  code: CODE,
  commonChanges: [
    { name: "Loan type", text: "Each loan type is a separate group." },
    { name: "Filter", text: "Only matching loans are counted." },
    { name: "Empty group", text: "A group with no matches is absent." },
  ],
  patterns: [
    { name: "Filter first", text: "Drop rows that do not match." },
    { name: "Count per type", text: "Group and count the remaining rows." },
    { name: "Filter types", text: "Keep only Mortgage and Refinance rows." },
  ],
};
