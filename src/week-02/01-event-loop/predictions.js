// Fill each array with the strings in the order you expect them to be logged.
// Commit this file BEFORE running the tests: your git history is the proof
// that you predicted instead of copying the test output.

export const checkout = [
  "start checkout",
  "return 202",
  "update stock",
  "charge card",
  "mark order paid",
  "send receipt email",
];

export const webhookTimers = [
  "timer A: payment webhook",
  "microtask from A: update invoice",
  "timer B: refund webhook",
];

export const reserveSlotFlow = [
  "reserve: start",
  "lockSlot called",
  "handler continues",
  "reserve: locked",
  "reserve: done",
];

export const paymentGateway = [
  "executor runs",
  "waiting",
  "gateway responds",
  "payment confirmed",
  "retry check", 
];
