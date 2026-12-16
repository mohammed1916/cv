// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: join and concatenate. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 175, title: "Combine Two Tables", relation: "similar_to", pattern: "join two tables on a key" },
  { number: 1378, title: "Replace Employee ID With The Unique Identifier", relation: "similar_to", pattern: "left join keeps all rows" },
  { number: 1699, title: "Number of Calls Between Two Persons", relation: "similar_to", pattern: "group after a join" },
];

const CODE = "import pandas as pd\n\ndef display_names(person):\n    initial = person[\"profession\"].str[0]\n    out = pd.DataFrame({\"person_id\": person[\"person_id\"], \"display_name\": person[\"name\"] + \"(\" + initial + \")\"})\n    return out.sort_values(\"person_id\", ascending=False).reset_index(drop=True)\n";

export const template = {
  category: "Database",
  pattern: "Join and concatenate",
  templateName: "join-concatenate",
  title: "Concatenate the Name and the Profession",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Name format", text: "The output combines the name and profession text." },
    { name: "Missing profession", text: "A row with no profession still gets a name." },
    { name: "Order", text: "Rows are returned in the requested order." },
  ],
  patterns: [
    { name: "Join on key", text: "Match rows by id before building text." },
    { name: "Build text per row", text: "Concatenate fields in each output row." },
  ],
};
