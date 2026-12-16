// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: compare periods per driver. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 1174, title: "Immediate Food Delivery II", relation: "similar_to", pattern: "compare rows per customer" },
  { number: 1193, title: "Monthly Transactions I", relation: "similar_to", pattern: "group by period" },
];

const CODE = "import pandas as pd\ndef efficiency_gain(drivers, trips, split):\n    t = trips.assign(late=trips.trip_date >= split)\n    g = t.groupby([\"driver_id\", \"late\"])[[\"distance_km\", \"fuel_used\"]].sum()\n    eff = (g.distance_km / g.fuel_used).unstack(\"late\")\n    eff = eff.dropna()\n    eff[\"improvement\"] = (eff[True] - eff[False]).round(2)\n    out = eff[eff.improvement > 0].reset_index().merge(drivers, on=\"driver_id\")\n    out = out.sort_values([\"improvement\", \"name\"], ascending=[False, True])\n    return out[[\"driver_id\", \"name\", \"improvement\"]]\n";

export const template = {
  category: "Database",
  pattern: "Compare periods per driver",
  templateName: "compare-periods-driver",
  title: "Find Drivers with Improved Fuel Efficiency",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Improvement", text: "A driver improves when efficiency rises between periods." },
    { name: "Period", text: "Each period is a date range." },
    { name: "Output", text: "Rows are sorted by the improvement." },
  ],
  patterns: [
    { name: "Aggregate per period", text: "Average each period per driver." },
    { name: "Compare", text: "Subtract the two period averages." },
  ],
};
