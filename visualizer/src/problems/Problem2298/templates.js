// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: group by date filter. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 1193, title: "Monthly Transactions I", relation: "similar_to", pattern: "group rows by a date key" },
  { number: 1321, title: "Restaurant Growth", relation: "similar_to", pattern: "rolling sums grouped by date" },
  { number: 1174, title: "Immediate Food Delivery II", relation: "similar_to", pattern: "filter rows then aggregate" },
];

const CODE = "def weekend_and_working(tasks):\n    dates = pd.to_datetime(tasks[\"submit_date\"])\n    is_weekend = dates.dt.dayofweek >= 5\n    return pd.DataFrame({\"weekend_cnt\": [int(is_weekend.sum())], \"working_cnt\": [int((~is_weekend).sum())]})\n";

export const template = {
  category: "Database",
  pattern: "Group by date filter",
  templateName: "group-by-date-filter",
  title: "Tasks Count in the Weekend",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Weekday", text: "A weekend is Saturday or Sunday in the submit date." },
    { name: "Two counts", text: "Return the weekend count and the weekday count per task." },
    { name: "Empty input", text: "An input with no tasks yields two zero counts." },
  ],
  patterns: [
    { name: "Derive the weekday", text: "Turn each date into a weekday before counting." },
    { name: "Count in one pass", text: "A single pass counts both groups." },
  ],
};
