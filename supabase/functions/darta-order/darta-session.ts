// Is this Stripe Checkout session one of Darta's own? The Stripe account can be shared with other apps, and a buyer on any
// Payment Link can put any client_reference_id in the link's URL. Only the code that creates a session can set its metadata:
// stripe.ts sets metadata.order_no and client_reference_id to the same DA- number, so both must be there and agree.
// This file is copied into every function folder that reads sessions; tests/shared-copies.test.mjs keeps the copies identical.

export const ORDER_NO = /^DA-[A-HJKMNP-Z2-9]{7}$/;   // see ORDER_ALPHABET in darta-checkout/handler.ts

export function isDartaSession(s: any): boolean {
  const no = s?.metadata?.order_no;
  return typeof no === 'string' && ORDER_NO.test(no) && s?.client_reference_id === no;
}

/** A Darta membership checkout: the Darta Card comes with one. */
export function isDartaPlan(s: any): boolean {
  return isDartaSession(s) && s?.mode === 'subscription' && s?.metadata?.mode === 'plan';
}
