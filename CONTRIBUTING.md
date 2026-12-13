# Contributing

Thanks for helping! This is a small, zero-dependency library — contributions that keep it that way are the most valuable.

## Setup

```bash
git clone https://github.com/foodievlog422-ui/upi-paise-match.git
cd upi-paise-match
npm test
```

No dependencies to install. Node 18 or newer.

## Good first contributions

- **Bank message formats**: `parsePaymentText` should understand real credit messages from more banks/apps. Add the format as a test in `test/index.test.js` first (use a fake amount and UTR — never paste a real account number or a real UTR), then make it pass.
- **Docs and examples**: clearer README sections, framework examples (Express, Next.js, plain HTML QR page).
- **Edge cases**: money parsing, expiry behaviour, offset allocation.

## Rules

1. **Zero runtime dependencies.** If a change needs a package, open an issue first.
2. **Money stays integer paise.** Never do float arithmetic on amounts, and never silently round.
3. **Every change needs a test.** `npm test` must pass.
4. **No real financial data** in issues, tests, or examples — no real UPI IDs, account numbers, UTRs, or screenshots of bank messages. Use examples like `shop@okaxis` and `434512345678`.
5. Keep the public API backward compatible within a major version; discuss breaking changes in an issue first.

## Pull requests

- One change per PR, with a short description of what and why.
- Mention any related issue (`Fixes #12`).
- CI runs the test suite on Node 18, 20 and 22 — it must be green.

## Reporting bugs

Use the bug report template. Include the input that misbehaves (with fake data) and what you expected.
