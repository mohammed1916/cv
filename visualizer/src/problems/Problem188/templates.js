// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm'

const SIMILAR = [
  { number: 121, title: "Best Time to Buy and Sell Stock", relation: 'variation_of', pattern: "single trade is the k=1 case" },
  { number: 123, title: "Best Time to Buy and Sell Stock III", relation: 'similar_to', pattern: "fixed two trades" },
  { number: 309, title: "Best Time to Buy and Sell Stock with Cooldown", relation: 'similar_to', pattern: "state machine over hold and sold" },
]

export const template = {
  category: "DP",
  pattern: "Per-transaction buy/sell states",
  templateName: "k-transaction-dp",
  title: "Best time to buy and sell with k trades",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Trade limit", text: "Change k, or drop the limit entirely to sum every positive day-to-day rise." },
    { name: "Extra rules", text: "Add a cooldown or fee by adjusting the transition from sold back to held." },
  ],
  patterns: [
    { name: "Two rows of states", text: "For each trade index keep the best profit while holding and while not holding." },
    { name: "Rolling update", text: "Each price updates states from the previous trade count, so one pass over prices is enough." },
  ],
}
