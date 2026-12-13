export class PaiseMatchError extends Error {
  code: string;
  earliestExpiryAt?: number | null;
  constructor(code: string, message: string);
}

export function toPaise(amount: number | string): number;
export function fromPaise(paise: number): string;
export function formatINR(paise: number, options?: { symbol?: boolean }): string;
export function isValidVpa(vpa: unknown): boolean;

export interface BuildUpiUriOptions {
  vpa: string;
  payeeName: string;
  amountPaise?: number;
  amount?: number | string;
  note?: string;
  reference?: string;
  merchantCode?: string;
}
export function buildUpiUri(options: BuildUpiUriOptions): string;

export interface ParsedUpiUri {
  vpa: string | null;
  payeeName: string | null;
  amountPaise: number | null;
  currency: string | null;
  note: string | null;
  reference: string | null;
  merchantCode: string | null;
  extra: Record<string, string>;
}
export function parseUpiUri(uri: string): ParsedUpiUri;

export interface ParsedPaymentText {
  amountPaise: number | null;
  utr: string | null;
}
export function parsePaymentText(text: string): ParsedPaymentText;

export interface Allocation {
  orderId: string;
  baseAmountPaise: number;
  offsetPaise: number;
  amountPaise: number;
  amount: string;
  createdAt: number;
  expiresAt: number;
}

export interface AllocatorOptions {
  ttlMs?: number;
  minOffsetPaise?: number;
  maxOffsetPaise?: number;
  now?: () => number;
}

export interface AllocateOptions {
  orderId: string;
  baseAmountPaise?: number;
  baseAmount?: number | string;
  ttlMs?: number;
}

export interface Allocator {
  allocate(options: AllocateOptions): Allocation;
  matchAmountPaise(amountPaise: number): Allocation | null;
  matchPaymentText(text: string): ParsedPaymentText & { allocation: Allocation | null };
  release(orderId: string): boolean;
  get(orderId: string): Allocation | null;
  list(): Allocation[];
  sweep(): Allocation[];
  readonly size: number;
}

export function createAllocator(options?: AllocatorOptions): Allocator;
