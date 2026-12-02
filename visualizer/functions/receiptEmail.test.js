import test from 'node:test';
import assert from 'node:assert/strict';
import { purchaseReceipt, escapeHtml, formatAmount } from './receiptEmail.js';

const base = { name: 'Ada<script>', plan: 'monthly', amount: 214, currency: 'USD', expiresAt: Date.parse('2027-01-02T10:00:00Z'), orderId: 'order_TEST1', paidAt: Date.parse('2027-01-01T10:00:00Z') };

test('receipt escapes the customer name and never leaves raw markup from input', () => {
  const mail = purchaseReceipt(base);
  assert.equal(mail.html.includes('<script>'), false);
  assert.equal(mail.html.includes('Ada&lt;script&gt;'), true);
  assert.equal(escapeHtml(`"'&<>`), '&quot;&#39;&amp;&lt;&gt;');
});

test('receipt shows plan, amount, access date and order reference in both parts', () => {
  const mail = purchaseReceipt(base);
  assert.equal(mail.subject, 'Your Visualizer Pro monthly receipt');
  for (const part of [mail.html, mail.text]) {
    assert.ok(part.includes('Monthly'));
    assert.ok(part.includes('$2.14'));
    assert.ok(part.includes('order_TEST1'));
    assert.ok(part.includes('2 January 2027'));
  }
  assert.ok(mail.text.includes('Warm regards'));
});

test('lifetime receipts say Lifetime access instead of an expiry date', () => {
  const mail = purchaseReceipt({ ...base, plan: 'lifetime', amount: 5378, expiresAt: Date.parse('2126-01-01T00:00:00Z') });
  assert.ok(mail.html.includes('Lifetime access'));
  assert.ok(mail.text.includes('Access: Lifetime access'));
  assert.ok(!mail.text.includes('Access until'));
});

test('INR amounts use rupee formatting from paise', () => {
  assert.equal(formatAmount(19900, 'INR'), '₹199.00');
  assert.equal(formatAmount(214, 'USD'), '$2.14');
});

test('missing name falls back to a neutral greeting', () => {
  const mail = purchaseReceipt({ ...base, name: undefined });
  assert.ok(mail.text.startsWith('Hello there,'));
});
