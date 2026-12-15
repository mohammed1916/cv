# Edge-case data status: chunk-172

Format: folder | written | skipped (reason)

Problem3429 | written
Problem3430 | written
Problem3431 | written
Problem3432 | written
Problem3433 | written
Problem3434 | written
Problem3435 | written
Problem3436 | written (caveat: teaching rule, official statement not verified; see note below)
Problem3437 | written
Problem3438 | written
Problem3439 | written
Problem3440 | written
Problem3441 | written
Problem3442 | written
Problem3443 | written
Problem3444 | written
Problem3445 | written
Problem3446 | written
Problem3447 | written
Problem3448 | written

Totals: 20 written, 0 skipped.

## Notes

- Problem3436: the solver's file marks its rule as a teaching model, not the official statement. Cases test that teaching rule only. Treat them as provisional until the official rule is verified.
- Problem3433: one case (`strat-repeat-token`) tests a repeated token in one message. The solver counts every token, but whether the official rule allows repeats is unverified.
- Problem3448: no case uses an end digit of 0 because the solver's convention for it is not documented.
- Inputs were checked against each folder's `parseInput` bounds by reading the code. No solver was run and no expected outputs were typed.
