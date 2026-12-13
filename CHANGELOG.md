# Changelog

## 0.1.0 — 2026-12-13

- First release.
- `createAllocator`: unique-amount allocation (base + 1–99 paise) with expiry, release, and matching.
- `buildUpiUri` / `parseUpiUri` / `isValidVpa`: NPCI-style `upi://pay` links.
- `toPaise` / `fromPaise` / `formatINR`: integer-paise money helpers with Indian digit grouping.
- `parsePaymentText`: extract amount and UTR from a credit message.
- CLI: `upi-paise-match uri` and `upi-paise-match parse-text`.
