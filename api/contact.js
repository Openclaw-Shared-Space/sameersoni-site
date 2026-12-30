// Vercel Serverless Function: POST /api/contact
// Pure Node.js (zero npm dependencies, uses built-in fetch).
// Requires env var: RESEND_API_KEY (set in Vercel Project Settings).

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MAX_NAME = 100;
const MAX_EMAIL = 254;
const MAX_MESSAGE = 4000;
const ALLOWED_ORIGINS = new Set([
  "https://sameersoni.cv",
  "https://www.sameersoni.cv",
]);

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (ch) => {
    switch (ch) {
      case "&": return "&amp;";
      case "<": return "&lt;";
      case ">": return "&gt;";
      case '"': return "&quot;";
      default: return "&#39;";
    }
  });
}

function sendHtmlPage(res, status, heading, message) {
  res.statusCode = status;
  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.setHeader("X-Robots-Tag", "noindex");
  res.end(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="robots" content="noindex">
  <title>${escapeHtml(heading)} — Sameersoni</title>
  <link rel="icon" type="image/svg+xml" href="/favicon.svg">
  <link rel="stylesheet" href="/style.css">
</head>
<body>
  <main id="main-content">
    <div class="container">
      <section class="hero">
        <div class="stack-lg">
          <div class="stack">
            <p class="eyebrow">Contact Form</p>
            <h1 class="display-title">${escapeHtml(heading)}</h1>
            <p class="lead">${escapeHtml(message)}</p>
          </div>
          <div class="cluster">
            <a class="button button-primary" href="/contact">Back to Contact</a>
            <a class="button button-secondary" href="/">Home</a>
          </div>
        </div>
      </section>
    </div>
  </main>
</body>
</html>`);
}

async function readBody(req) {
  if (req.body && typeof req.body === "object") {
    return req.body;
  }
  const chunks = [];
  for await (const chunk of req) {
    chunks.push(chunk);
  }
  const raw = Buffer.concat(chunks).toString("utf8");
  if (!raw) return {};

  const ct = String(req.headers["content-type"] || "");
  if (ct.includes("application/json")) {
    try {
      return JSON.parse(raw);
    } catch {
      return {};
    }
  }
  return Object.fromEntries(new URLSearchParams(raw));
}

function wantsJson(req) {
  return String(req.headers.accept || "").includes("application/json");
}

function sendJson(res, status, body) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.end(JSON.stringify(body));
}

function sendError(req, res, status, heading, message) {
  if (wantsJson(req)) {
    return sendJson(res, status, { ok: false, heading, error: message });
  }
  return sendHtmlPage(res, status, heading, message);
}

function sendSuccess(req, res) {
  if (wantsJson(req)) {
    return sendJson(res, 200, {
      ok: true,
      message: "Message received. I'll get back to you shortly.",
    });
  }
  return redirect(res, "/thanks");
}

function buildEmailHtml({ name, email, message }) {
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeMessage = escapeHtml(message).replace(/\r\n|\r|\n/g, "<br>");
  const sentAt = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Singapore",
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(new Date());

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>New Message from ${safeName}</title>
</head>
<body style="margin:0;padding:24px 16px;background-color:#fafafa;color:#18181b;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:560px;margin:0 auto;background-color:#ffffff;border:1px solid #e4e4e7;border-radius:10px;overflow:hidden;">
    <tr>
      <td style="padding:20px 24px;border-bottom:1px solid #e4e4e7;">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
          <tr>
            <td style="vertical-align:middle;">
              <span style="display:inline-block;width:26px;height:26px;line-height:26px;text-align:center;border-radius:6px;background-color:#18181b;color:#fafafa;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12px;font-weight:700;vertical-align:middle;">SS</span>
              <span style="margin-left:8px;font-size:15px;font-weight:600;color:#18181b;vertical-align:middle;">Sameersoni</span>
            </td>
            <td align="right" style="vertical-align:middle;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11px;color:#63636c;">
              <a href="https://sameersoni.cv" style="color:#63636c;text-decoration:none;">sameersoni.cv</a>
            </td>
          </tr>
        </table>
      </td>
    </tr>
    <tr>
      <td style="padding:24px;">
        <h1 style="margin:0 0 16px;font-size:18px;font-weight:600;color:#18181b;">New message from ${safeName}</h1>
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin-bottom:20px;background-color:#f4f4f5;border-radius:8px;">
          <tr>
            <td style="padding:12px 16px;font-size:13px;line-height:1.6;">
              <div><strong style="color:#52525b;">From:</strong> <span style="color:#18181b;">${safeName}</span></div>
              <div><strong style="color:#52525b;">Email:</strong> <a href="mailto:${safeEmail}" style="color:#18181b;text-decoration:underline;">${safeEmail}</a></div>
            </td>
          </tr>
        </table>
        <div style="font-size:15px;line-height:1.65;color:#27272a;padding:4px 0;">
          ${safeMessage}
        </div>
      </td>
    </tr>
    <tr>
      <td style="padding:14px 24px;border-top:1px solid #e4e4e7;font-size:12px;color:#63636c;">
        ${escapeHtml(sentAt)} (SGT)
      </td>
    </tr>
  </table>
</body>
</html>`;
}

function redirect(res, location) {
  res.statusCode = 303;
  res.setHeader("Location", location);
  res.end();
}

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return sendError(
      req,
      res,
      405,
      "Method not allowed.",
      "Please submit your message using the contact form."
    );
  }

  // Basic cross-site POST guard (allow missing Origin for strict privacy browsers)
  const origin = req.headers.origin;
  if (origin && !ALLOWED_ORIGINS.has(origin) && !origin.endsWith(".vercel.app")) {
    return sendError(
      req,
      res,
      403,
      "Request blocked.",
      "Submissions are only accepted directly from sameersoni.cv."
    );
  }

  const data = await readBody(req);

  // Honeypot check: bots fill the hidden "website" field — silently succeed
  if (data.website && String(data.website).trim() !== "") {
    return sendSuccess(req, res);
  }

  const name = String(data.name || "").replace(/[\r\n]+/g, " ").trim();
  const email = String(data.email || "").trim();
  const message = String(data.message || "").trim();

  if (!name || name.length > MAX_NAME) {
    return sendError(
      req,
      res,
      400,
      "Invalid name.",
      `Please enter your name (up to ${MAX_NAME} characters).`
    );
  }
  if (!email || email.length > MAX_EMAIL || !EMAIL_RE.test(email)) {
    return sendError(
      req,
      res,
      400,
      "Invalid email.",
      "Please enter a valid email address so I can reply."
    );
  }
  if (!message || message.length > MAX_MESSAGE) {
    return sendError(
      req,
      res,
      400,
      "Invalid message.",
      `Please enter a message (up to ${MAX_MESSAGE} characters).`
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("Missing RESEND_API_KEY environment variable");
    return sendError(
      req,
      res,
      503,
      "Form temporarily unavailable.",
      "Please email hello@sameersoni.cv directly while the form is being configured."
    );
  }

  const toEmail = process.env.CONTACT_TO_EMAIL || "hello@sameersoni.cv";
  const fromEmail = process.env.CONTACT_FROM_EMAIL || "Sameersoni Contact <hello@sameersoni.cv>";

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: `New message from ${name} (sameersoni.cv)`,
        html: buildEmailHtml({ name, email, message }),
        text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      }),
    });

    if (!response.ok) {
      const errText = await response.text().catch(() => "");
      console.error("Resend API error:", response.status, errText);
      return sendError(
        req,
        res,
        502,
        "Couldn't send message.",
        "Something went wrong sending your message. Please email hello@sameersoni.cv directly."
      );
    }

    return sendSuccess(req, res);
  } catch (err) {
    console.error("Contact form error:", err);
    return sendError(
      req,
      res,
      502,
      "Couldn't send message.",
      "Something went wrong sending your message. Please email hello@sameersoni.cv directly."
    );
  }
};
