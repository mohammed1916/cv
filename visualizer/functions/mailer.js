// Sends mail through Gmail SMTP (Nodemailer), the same approach the grocery project uses.
// The From address is hello@visualizer.pro. Gmail sends it only if that address is added under
// Gmail "Send mail as" for the sending account (see the setup notes in the project README).
import nodemailer from 'nodemailer';

const SENDING_ACCOUNT = process.env.GMAIL_USER || 'hello@visualizer.pro';
const FROM = process.env.MAIL_FROM || 'Visualizer Pro <hello@visualizer.pro>';

let transporter = null;
function getTransporter(password) {
  if (!transporter) {
    transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: { user: SENDING_ACCOUNT, pass: password },
    });
  }
  return transporter;
}

export async function sendMail({ to, subject, text }, password) {
  if (!password) throw new Error('GMAIL_APP_PASSWORD is not set.');
  await getTransporter(password).sendMail({ from: FROM, to, subject, text });
}
