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
      message: "Your message has been delivered to hello@sameersoni.cv. I'll reply as soon as I can.",
    });
  }
  return redirect(res, "/thanks");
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
