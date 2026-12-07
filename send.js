const nodemailer = require("nodemailer");

// Sends each draft to YOUR OWN inbox only, as a [TEST] email.
// Credentials come from Vercel environment variables, never from the repo.
module.exports = async (req, res) => {
  if (req.method !== "POST") {
    return res.status(405).end();
  }

  const { GMAIL_USER, GMAIL_APP_PASSWORD } = process.env;
  if (!GMAIL_USER || !GMAIL_APP_PASSWORD) {
    return res.status(500).json({ error: "Mail is not configured" });
  }

  const items = (req.body && req.body.items) || [];
  if (!Array.isArray(items) || !items.length || items.length > 50) {
    return res.status(400).json({ error: "Send 1 to 50 drafts" });
  }

  const t = nodemailer.createTransport({
    service: "gmail",
    auth: { user: GMAIL_USER, pass: GMAIL_APP_PASSWORD },
  });
  try {
    for (const i of items) {
      await t.sendMail({
        from: GMAIL_USER,
        to: GMAIL_USER, // always yourself, never a founder
        subject: "[TEST] " + String(i.subject).slice(0, 200),
        text: String(i.body).slice(0, 5000),
      });
    }
    res.status(200).json({ sent: items.length });
  } catch (e) {
    res.status(500).json({ error: "Send failed" });
  }
};
