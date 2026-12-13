#!/usr/bin/env node
import { buildUpiUri, parsePaymentText, formatINR } from "../src/index.js";

const [command, ...args] = process.argv.slice(2);

function flag(name) {
  const i = args.indexOf(`--${name}`);
  return i === -1 ? undefined : args[i + 1];
}

try {
  if (command === "uri") {
    console.log(
      buildUpiUri({
        vpa: flag("vpa"),
        payeeName: flag("name"),
        amount: flag("amount"),
        note: flag("note"),
        reference: flag("reference"),
      }),
    );
  } else if (command === "parse-text") {
    const parsed = parsePaymentText(args.join(" "));
    console.log(
      JSON.stringify(
        {
          ...parsed,
          amount: parsed.amountPaise === null ? null : formatINR(parsed.amountPaise),
        },
        null,
        2,
      ),
    );
  } else {
    console.log(`upi-paise-match

Usage:
  upi-paise-match uri --vpa shop@okaxis --name "My Shop" --amount 499.01 --note ORD-42
  upi-paise-match parse-text "Credited Rs. 499.01 UPI Ref No: 434512345678"`);
    process.exitCode = command ? 1 : 0;
  }
} catch (err) {
  console.error(`Error (${err.code ?? "ERROR"}): ${err.message}`);
  process.exitCode = 1;
}
