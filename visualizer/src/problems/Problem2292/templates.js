// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// SQL teaching model: count orders per product and year, then keep products with busy years in a row.

const SIMILAR = [
  { number: 1454, title: "Active Users", relation: "general_pattern", pattern: "count rows per group with a threshold" },
  { number: 180, title: "Consecutive Numbers", relation: "similar_to", pattern: "match each row to the next row" },
  { number: 1341, title: "Movie Rating", relation: "general_pattern", pattern: "group and rank counts" },
];

const CODE = `def consecutive_years(orders):
    orders = orders.assign(yr=orders["purchase_date"].str[:4].astype(int))
    yearly = (orders.groupby(["product_id", "yr"])
              .size().reset_index(name="cnt"))
    busy = yearly[yearly["cnt"] >= 3]
    merged = busy.merge(busy, on="product_id")
    hits = merged[merged["yr_y"] == merged["yr_x"] + 1]
    return hits[["product_id"]].drop_duplicates().sort_values("product_id")
`;

export const template = {
  category: "Database",
  pattern: "Consecutive years with a threshold",
  templateName: "consecutive-years-threshold-sql",
  title: "Products with busy consecutive years",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Threshold", text: "Change the count cutoff from three." },
    { name: "Run length", text: "Check longer runs with more self-joins or a window." },
    { name: "Output years", text: "Return the years when the statement asks for them." },
  ],
  patterns: [
    { name: "Aggregate then join", text: "Count first, then compare the counts against a shifted copy." },
    { name: "Shift by one", text: "Year plus one matches the next year." },
    { name: "Distinct products", text: "A product counts once even when it has several streaks." },
  ],
};
