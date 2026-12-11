import nodemailer from 'nodemailer';

const allowedOrigins = new Set([
  'http://localhost:5173',
  'http://127.0.0.1:5173',
  'https://fizawebstudio.vercel.app',
]);

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function jsonResponse(res, status, body) {
  res.status(status).json(body);
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');

  if (req.method === 'OPTIONS') {
    res.setHeader('Allow', 'POST');
    return res.status(204).end();
  }

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return jsonResponse(res, 405, { error: 'Method not allowed' });
  }

  const origin = req.headers.origin;
  if (origin && !allowedOrigins.has(origin.replace(/\/$/, ''))) {
    return jsonResponse(res, 403, { error: 'Invalid request origin' });
  }

  const contentLength = Number(req.headers['content-length'] || 0);
  if (contentLength > 100000) {
    return jsonResponse(res, 413, { error: 'Submission is too large' });
  }

  const body = req.body && typeof req.body === 'object' ? req.body : {};
  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
  const service = typeof body.services === 'string' ? body.services.trim() : '';
  const message = typeof body.message === 'string' ? body.message.trim() : '';
  const website = typeof body.website === 'string' ? body.website.trim() : '';

  if (website) {
    return jsonResponse(res, 200, { success: true });
  }

  if (!name || !email || !message) {
    return jsonResponse(res, 400, { error: 'Please provide your name, email address and message.' });
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return jsonResponse(res, 400, { error: 'Please provide a valid email address.' });
  }

  if (name.length > 120 || email.length > 320 || phone.length > 60 || service.length > 160 || message.length > 10000) {
    return jsonResponse(res, 400, { error: 'One or more fields are too long.' });
  }

  const gmailUser = process.env.GMAIL_USER?.trim();
  const gmailAppPassword = process.env.GMAIL_APP_PASSWORD?.replace(/\s/g, '');
  const leadsToEmail = process.env.LEADS_TO_EMAIL?.trim() || process.env.ADMIN_EMAIL?.trim();

  if (!gmailUser || !gmailAppPassword || !leadsToEmail) {
    console.error('Gmail SMTP environment variables are not configured');
    return jsonResponse(res, 503, { error: 'Email delivery is temporarily unavailable.' });
  }

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safePhone = escapeHtml(phone || 'Not provided');
  const safeService = escapeHtml(service || 'Not specified');
  const safeMessage = escapeHtml(message).replace(/\r?\n/g, '<br>');
  const submittedAt = new Intl.DateTimeFormat('en-PK', {
    dateStyle: 'long',
    timeStyle: 'long',
  }).format(new Date());

  const html = `<!doctype html>
<html lang="en">
  <body style="margin:0;background:#f4f6f8;font-family:Arial,Helvetica,sans-serif;color:#0a0c14;">
    <div style="padding:28px 12px;">
      <div style="max-width:620px;margin:0 auto;background:#ffffff;border:1px solid #e6eaef;border-radius:16px;overflow:hidden;">
        <div style="padding:24px 28px;background:#15151a;border-bottom:4px solid #f97316;">
          <p style="margin:0 0 8px;font-size:12px;font-weight:bold;letter-spacing:1.5px;text-transform:uppercase;color:#fb923c;">Fiza Web Studio</p>
          <h1 style="margin:0;font-size:24px;line-height:1.25;color:#ffffff;">New Website Inquiry</h1>
        </div>
        <div style="padding:24px 28px;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;font-size:14px;">
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid #e6eaef;color:#5e6e83;width:35%;"><strong>Customer Name</strong></td>
              <td style="padding:10px 0;border-bottom:1px solid #e6eaef;">${safeName}</td>
            </tr>
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid #e6eaef;color:#5e6e83;"><strong>Customer Email</strong></td>
              <td style="padding:10px 0;border-bottom:1px solid #e6eaef;"><a href="mailto:${safeEmail}" style="color:#ea580c;text-decoration:none;">${safeEmail}</a></td>
            </tr>
            ${phone ? `<tr><td style="padding:10px 0;border-bottom:1px solid #e6eaef;color:#5e6e83;"><strong>Phone Number</strong></td><td style="padding:10px 0;border-bottom:1px solid #e6eaef;">${safePhone}</td></tr>` : ''}
            ${service ? `<tr><td style="padding:10px 0;border-bottom:1px solid #e6eaef;color:#5e6e83;"><strong>Selected Service</strong></td><td style="padding:10px 0;border-bottom:1px solid #e6eaef;">${safeService}</td></tr>` : ''}
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid #e6eaef;color:#5e6e83;"><strong>Submission Date</strong></td>
              <td style="padding:10px 0;border-bottom:1px solid #e6eaef;">${escapeHtml(submittedAt)}</td>
            </tr>
          </table>
          <div style="margin-top:22px;">
            <p style="margin:0 0 8px;color:#5e6e83;font-size:12px;font-weight:bold;text-transform:uppercase;letter-spacing:1px;">Message</p>
            <div style="padding:16px;background:#f4f6f8;border-radius:10px;font-size:15px;line-height:1.7;">${safeMessage}</div>
          </div>
          <a href="mailto:${safeEmail}" style="display:inline-block;margin-top:22px;padding:12px 18px;background:#f97316;color:#ffffff;border-radius:8px;text-decoration:none;font-size:14px;font-weight:bold;">Reply to Customer</a>
        </div>
      </div>
    </div>
  </body>
</html>`;

  const text = [
    'New Website Inquiry - Fiza Web Studio',
    '',
    `Customer Name: ${name}`,
    `Customer Email: ${email}`,
    ...(phone ? [`Phone Number: ${phone}`] : []),
    ...(service ? [`Selected Service: ${service}`] : []),
    `Submission Date and Time: ${submittedAt}`,
    '',
    'Message:',
    message,
  ].join('\n');

  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: gmailUser,
        pass: gmailAppPassword,
      },
    });

    await transporter.sendMail({
      from: `Fiza Web Studio <${gmailUser}>`,
      to: leadsToEmail,
      replyTo: email,
      subject: 'New Website Inquiry - Fiza Web Studio',
      text,
      html,
    });

    return jsonResponse(res, 200, { success: true, emailSent: true });
  } catch (error) {
    console.error('Gmail SMTP delivery failed');
    return jsonResponse(res, 502, { error: 'Unable to send your inquiry. Please try again.' });
  }
}
