// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// SQL teaching model: add departures and arrivals per airport, then keep every airport tied for the top.

const SIMILAR = [
  { number: 1435, title: "Create a Session Bar Chart", relation: "general_pattern", pattern: "bucket values into groups" },
  { number: 578, title: "Get Highest Answer Rate Question", relation: "general_pattern", pattern: "rank by a computed count" },
  { number: 197, title: "Rising Temperature", relation: "general_pattern", pattern: "compare rows with a shifted partner" },
];

const CODE = `def busiest_airports(flights):
    out = flights[["departure_airport", "flights_count"]].rename(columns={"departure_airport": "airport_id"})
    back = flights[["arrival_airport", "flights_count"]].rename(columns={"arrival_airport": "airport_id"})
    totals = pd.concat([out, back]).groupby("airport_id").flights_count.sum()
    top = totals[totals == totals.max()].index
    return pd.DataFrame({"airport_id": sorted(top)})
`;

export const template = {
  category: "Database",
  pattern: "Combine two counts and keep the top",
  templateName: "combine-counts-top-sql",
  title: "Airport with the most traffic",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Measure", text: "Count rows instead of summing a column when the statement counts events." },
    { name: "Ties", text: "Keep one row when ties are not allowed." },
    { name: "Direction", text: "Use only departures or only arrivals when the question asks for one side." },
  ],
  patterns: [
    { name: "Two sides", text: "Each flight appears once as a departure and once as an arrival." },
    { name: "Union then group", text: "Stack both sides, then group them into one total." },
    { name: "Keep the top", text: "Filter to the maximum, keeping every tie." },
  ],
};
