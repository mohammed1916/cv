// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: compare stock with sales. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 1607, title: "Sellers With No Sales", relation: "similar_to", pattern: "compare totals per key" },
  { number: 1148, title: "Article Views I", relation: "similar_to", pattern: "group then filter" },
];

const CODE = "import pandas as pd\ndef imbalanced_stores(stores, inventory):\n    inv = inventory.copy()\n    inv[\"avg_price\"] = inv.groupby(\"store_id\").price.transform(\"mean\")\n    counts = inv.groupby(\"store_id\").size().rename(\"items\")\n    high = inv[inv.price > inv.avg_price].groupby(\"store_id\").quantity.sum().rename(\"high_stock\")\n    low = inv[inv.price < inv.avg_price].groupby(\"store_id\").quantity.sum().rename(\"low_stock\")\n    out = pd.concat([counts, high, low], axis=1).fillna(0).astype(int).reset_index()\n    out = out[(out.items >= 2) & (out.high_stock < out.low_stock)].merge(stores, on=\"store_id\")\n    return out.sort_values(\"store_name\")[[\"store_id\", \"store_name\", \"high_stock\", \"low_stock\"]]\n";

export const template = {
  category: "Database",
  pattern: "Compare stock with sales",
  templateName: "stock-sales-imbalance",
  title: "Find Stores with Inventory Imbalance",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Imbalance", text: "A store is imbalanced when stock differs from sales." },
    { name: "Threshold", text: "Only differences past a threshold count." },
    { name: "Output", text: "Rows are sorted by store." },
  ],
  patterns: [
    { name: "Per store totals", text: "Sum stock and sales per store." },
    { name: "Filter by gap", text: "Keep stores whose gap passes the threshold." },
  ],
};
