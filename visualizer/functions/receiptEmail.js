// Purchase receipt for Visualizer Pro. Pure functions only, so the content can be tested without sending mail.
const SITE = 'https://visualizer.pro';
const SUPPORT = 'hello@visualizer.pro';

const PLAN_LABELS = { monthly: 'Monthly', annual: 'Yearly', lifetime: 'Lifetime' };

export function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// Amounts are stored in minor units (cents or paise).
export function formatAmount(amountMinor, currency) {
  const code = currency === 'INR' ? 'INR' : 'USD';
  return new Intl.NumberFormat(code === 'INR' ? 'en-IN' : 'en-US', { style: 'currency', currency: code }).format(amountMinor / 100);
}

export function formatDate(ms) {
  return new Intl.DateTimeFormat('en-GB', { dateStyle: 'long', timeStyle: 'short', timeZone: 'UTC' }).format(new Date(ms)) + ' (UTC)';
}

export function purchaseReceipt({ name, plan, amount, currency, expiresAt, orderId, paidAt }) {
  const planLabel = PLAN_LABELS[plan] || 'Visualizer Pro';
  const isLifetime = plan === 'lifetime';
  const firstName = String(name || '').trim().split(/\s+/)[0] || 'there';
  const amountText = formatAmount(amount, currency);
  const accessText = isLifetime ? 'Lifetime access' : formatDate(expiresAt);
  const paidText = formatDate(paidAt || Date.now());
  const subject = `Your Visualizer Pro ${planLabel.toLowerCase()} receipt`;

  const rows = [
    ['Plan', planLabel],
    ['Amount paid', amountText],
    ['Paid on', paidText],
    [isLifetime ? 'Access' : 'Access until', accessText],
    ['Order reference', orderId],
  ];
  const rowHtml = rows.map(([label, value], index) => `
          <tr>
            <td style="padding:12px 0;${index < rows.length - 1 ? 'border-bottom:1px solid #e5e7eb;' : ''}font-family:Arial,Helvetica,sans-serif;font-size:14px;color:#6b7280;width:40%;">${escapeHtml(label)}</td>
            <td align="right" style="padding:12px 0;${index < rows.length - 1 ? 'border-bottom:1px solid #e5e7eb;' : ''}font-family:Arial,Helvetica,sans-serif;font-size:14px;color:#111827;font-weight:600;">${escapeHtml(value)}</td>
          </tr>`).join('');

  const html = `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escapeHtml(subject)}</title></head>
<body style="margin:0;padding:0;background:#f3f4f6;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f3f4f6;padding:32px 12px;">
    <tr><td align="center">
      <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#ffffff;border-radius:14px;overflow:hidden;">
        <tr><td style="background:linear-gradient(135deg,#6244ba,#48318b);background-color:#6244ba;padding:28px 32px;font-family:Arial,Helvetica,sans-serif;color:#ffffff;">
          <div style="font-size:13px;letter-spacing:.12em;text-transform:uppercase;opacity:.85;">Payment receipt</div>
          <div style="font-size:24px;font-weight:700;margin-top:6px;">Visualizer Pro</div>
        </td></tr>
        <tr><td style="padding:32px;font-family:Arial,Helvetica,sans-serif;color:#111827;">
          <p style="margin:0 0 16px;font-size:16px;line-height:1.6;">Hello ${escapeHtml(firstName)},</p>
          <p style="margin:0 0 24px;font-size:16px;line-height:1.6;">Thank you for subscribing to Visualizer Pro. Your payment has been received and your access is now active.</p>
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-top:1px solid #e5e7eb;border-bottom:1px solid #e5e7eb;margin:8px 0 28px;">${rowHtml}
          </table>
          <table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 auto 28px;">
            <tr><td align="center" style="border-radius:10px;background:#6244ba;">
              <a href="${SITE}" style="display:inline-block;padding:13px 26px;font-family:Arial,Helvetica,sans-serif;font-size:15px;font-weight:600;color:#ffffff;text-decoration:none;">Open Visualizer Pro</a>
            </td></tr>
          </table>
          <p style="margin:0 0 6px;font-size:14px;line-height:1.6;color:#374151;">Need a refund? Requests within 7 days of purchase are refunded in full. See <a href="${SITE}/refunds.html" style="color:#6244ba;">refunds</a>.</p>
          <p style="margin:0 0 28px;font-size:14px;line-height:1.6;color:#374151;">Questions about billing? Reply to this email or write to <a href="mailto:${SUPPORT}" style="color:#6244ba;">${SUPPORT}</a>.</p>
          <p style="margin:0;font-size:16px;line-height:1.6;">Warm regards,<br><strong>The Visualizer Pro team</strong></p>
        </td></tr>
        <tr><td style="background:#f9fafb;padding:20px 32px;font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:1.6;color:#6b7280;text-align:center;">
          You received this email because you purchased Visualizer Pro.<br>
          <a href="${SITE}/terms.html" style="color:#6b7280;">Terms</a> &middot; <a href="${SITE}/pricing.html" style="color:#6b7280;">Pricing</a> &middot; <a href="${SITE}/refunds.html" style="color:#6b7280;">Refunds</a> &middot; <a href="${SITE}/contact.html" style="color:#6b7280;">Contact</a>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;

  const text = [
    `Hello ${firstName},`,
    '',
    'Thank you for subscribing to Visualizer Pro. Your payment has been received and your access is now active.',
    '',
    ...rows.map(([label, value]) => `${label}: ${value}`),
    '',
    `Open Visualizer Pro: ${SITE}`,
    'Refunds: requests within 7 days of purchase are refunded in full. See ' + `${SITE}/refunds.html`,
    `Questions about billing: ${SUPPORT}`,
    '',
    'Warm regards,',
    'The Visualizer Pro team',
  ].join('\n');

  return { subject, html, text };
}
