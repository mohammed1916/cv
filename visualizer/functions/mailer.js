// Sends transactional mail through Brevo's HTTP API. The sender address must be a verified
// sender or a domain authenticated in Brevo (visualizer.pro). The API key is the BREVO_API_KEY secret.
const BREVO_URL = 'https://api.brevo.com/v3/smtp/email';
const SENDER_EMAIL = process.env.MAIL_FROM_EMAIL || 'hello@visualizer.pro';
const SENDER_NAME = process.env.MAIL_FROM_NAME || 'Visualizer Pro';

export async function sendMail({ to, subject, text }, apiKey) {
  if (!apiKey) throw new Error('BREVO_API_KEY is not set.');
  const response = await fetch(BREVO_URL, {
    method: 'POST',
    headers: { 'api-key': apiKey, 'content-type': 'application/json', accept: 'application/json' },
    body: JSON.stringify({ sender: { name: SENDER_NAME, email: SENDER_EMAIL }, to: [{ email: to }], subject, textContent: text }),
    signal: AbortSignal.timeout(15000),
  });
  if (!response.ok) throw new Error(`Brevo rejected the email with status ${response.status}.`);
}
