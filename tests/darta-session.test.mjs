// The sessions darta-checkout creates must pass the check that darta-order and darta-wallet apply, or real customers get "not found".
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { newOrderNo } from '../supabase/functions/darta-checkout/handler.ts';
import { parseCart, quote } from '../supabase/functions/darta-checkout/pricing.ts';
import { planSessionParams, sessionParams } from '../supabase/functions/darta-checkout/stripe.ts';
import { isDartaPlan, isDartaSession } from '../supabase/functions/darta-checkout/darta-session.ts';

const catalog = JSON.parse(readFileSync(new URL('./fixtures/catalog.json', import.meta.url), 'utf8'));
const product = catalog.products.find((p) => !p.digital && !p.recurring && !p.variants);
// what Stripe hands back for a session created with these params
const asSession = (p) => ({ mode: p.mode, client_reference_id: p.client_reference_id, metadata: p.metadata });

test('every order number checkout can make passes the order-number check', () => {
  for (let i = 0; i < 300; i++) {
    const no = newOrderNo(Uint8Array.from({ length: 7 }, () => Math.floor(Math.random() * 256)));
    assert.ok(isDartaSession({ client_reference_id: no, metadata: { order_no: no } }), no);
  }
});

test('a shop checkout is a Darta session but not a membership; a plan checkout is both', () => {
  const ctx = { siteUrl: 'https://shop.example', orderNo: 'DA-ABCDEFG', now: 1_800_000_000, withImages: false };
  const cart = parseCart({ lines: [{ id: product.id, q: 1 }] });
  const q = quote(catalog, cart.value);
  assert.ok(q.ok);
  const shop = asSession(sessionParams(q.value, ctx));
  assert.equal(isDartaSession(shop), true);
  assert.equal(isDartaPlan(shop), false);
  const plan = asSession(planSessionParams({ id: 'essential', name: 'Darta Essential', lang: 'it', total: 3490 }, ctx));
  assert.equal(isDartaSession(plan), true);
  assert.equal(isDartaPlan(plan), true);
});
