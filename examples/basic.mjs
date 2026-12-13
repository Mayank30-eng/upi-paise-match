import { createAllocator, buildUpiUri, formatINR } from "../src/index.js";

const allocator = createAllocator({ ttlMs: 15 * 60 * 1000 });

// Two customers buy the same ₹499 plan at the same time.
for (const orderId of ["ORD-1001", "ORD-1002"]) {
  const slot = allocator.allocate({ orderId, baseAmount: 499 });
  const uri = buildUpiUri({
    vpa: "yourshop@okhdfcbank",
    payeeName: "Your Shop",
    amountPaise: slot.amountPaise,
    note: orderId,
    reference: orderId,
  });
  console.log(orderId, "pays", formatINR(slot.amountPaise));
  console.log("  ", uri);
}

// Later, a bank credit of ₹499.02 arrives. Which order was it?
const match = allocator.matchPaymentText(
  "Your account is credited with Rs. 499.02. UPI Ref No: 434512345678",
);
console.log("Credit matched order:", match.allocation.orderId, "| UTR:", match.utr);
console.log("Remember: confirm the credit in your bank app before fulfilling.");
