// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 175, title: "Combine Two Tables", relation: "similar_to", pattern: "left join keeps unmatched rows" },
  { number: 577, title: "Employee Bonus", relation: "similar_to", pattern: "left join then a default for a missing match" },
];

const CODE = "def final_prices(products, discounts):\n    m = products.merge(discounts, on='category', how='left')\n    m['discount'] = m['discount'].fillna(0).astype(int)\n    m['final_price'] = m.price * (100 - m.discount) / 100\n    return m[['product_id', 'final_price']].sort_values('product_id')\n";

export const template = {
  category: "Functions",
  pattern: "Discount by a function",
  templateName: "discount-function",
  title: "Calculate Product Final Price",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Rounding", text: "Round the final price if the statement asks for it." },
    { name: "Default discount", text: "A missing discount row means zero percent." },
    { name: "Several rules", text: "Take the largest or the sum when several rows match." },
  ],
  patterns: [
    { name: "Left join", text: "Keep every product even if no discount row exists." },
    { name: "Default to zero", text: "Replace a missing discount with zero." },
  ],
};
