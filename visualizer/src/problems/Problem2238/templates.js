// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: count per key with zeros. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 1729, title: "Find Followers Count", relation: "similar_to", pattern: "count rows per key" },
  { number: 596, title: "Classes More Than 5 Students", relation: "similar_to", pattern: "count per group then filter" },
  { number: 620, title: "Not Boring Movies", relation: "similar_to", pattern: "filter then order by a field" },
];

const CODE = "import pandas as pd\n\ndef passenger_counts(rides):\n    drivers = sorted(set(rides.driver_id))\n    counts = rides.passenger_id.value_counts()\n    return [{\"driver_id\": d, \"cnt\": int(counts.get(d, 0))} for d in drivers]\n";

export const template = {
  category: "Database",
  pattern: "Count per key with zeros",
  templateName: "count-per-key-zeros",
  title: "Number of Times a Driver Was a Passenger",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Driver and passenger", text: "The same person can appear in both roles." },
    { name: "Zero counts", text: "A driver with no passenger rides still appears." },
    { name: "Per driver", text: "Each driver gets one count." },
  ],
  patterns: [
    { name: "Count the other side", text: "Count passenger appearances as a separate table." },
    { name: "Left join", text: "Keep drivers with no matches at zero." },
  ],
};
