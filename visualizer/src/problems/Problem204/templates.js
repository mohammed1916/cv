// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm'

const SIMILAR = [
  { number: 2523, title: "Closest Prime Numbers in Range", relation: 'variation_of', pattern: "sieve then scan" },
  { number: 1175, title: "Prime Arrangements", relation: 'similar_to', pattern: "count primes up to n" },
]

export const template = {
  category: "Math",
  pattern: "Sieve of Eratosthenes",
  templateName: "sieve",
  title: "Count primes",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Segmented sieve", text: "Sieve in blocks when the range is too big for memory." },
    { name: "Smallest factor", text: "Store the smallest prime factor instead of a boolean to factor numbers." },
  ],
  patterns: [
    { name: "Start at p squared", text: "Smaller multiples were already marked by smaller primes." },
    { name: "Stop at square root", text: "Only primes up to the square root of n need to cross out multiples." },
  ],
}
