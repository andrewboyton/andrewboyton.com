/// <reference path="../pb_data/types.d.ts" />

onRecordAfterCreateSuccess((e) => {
  const NOTIFY_TO = "enquiries@andrewboyton.com";
  const r = e.record;
  const name = r.get("name") || "(no name)";
  const email = r.get("email") || "";
  const phone = r.get("phone") || "";
  const service = r.get("service") || "General Enquiry";
  const audience = r.get("audience") || "";
  const format = r.get("format") || "";
  const preferredTime = r.get("preferred_time") || "";
  const message = r.get("message") || "";

  const subject = `New enquiry: ${service} — ${name}`;

  const replyToLine = email
    ? `<p style="font-family:Inter,Arial,sans-serif;font-size:13px;margin:0 0 14px;">Reply to this enquiry: <a href="mailto:${encodeURIComponent(email)}" style="color:#1a2d4d;">${String(email).replace(/</g, "&lt;")}</a></p>`
    : "";

  const rows = [
    ["Name", name],
    ["Email", email],
    ["Phone", phone],
    ["Service", service],
    ["Audience", audience],
    ["Format", format],
    ["Preferred time", preferredTime],
    ["Message", message],
  ];

  const html = `
    <h2>New website enquiry</h2>
    ${replyToLine}
    <table cellpadding="6" cellspacing="0" style="font-family:Inter,Arial,sans-serif;font-size:14px;color:#1a2d4d;">
      ${rows
        .map(
          ([k, v]) =>
            `<tr><td style="font-weight:600;vertical-align:top;white-space:nowrap;">${k}</td><td>${String(v).replace(/</g, "&lt;")}</td></tr>`,
        )
        .join("")}
    </table>
    <p style="font-family:Inter,Arial,sans-serif;font-size:12px;color:#666;margin-top:18px;">Submitted via the Andrew Boyton website.</p>
  `;

  const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n");

  const msg = new MailerMessage({
    from: { name: "Andrew Boyton Website" },
    to: [{ address: NOTIFY_TO }],
    subject,
    html,
    text,
  });

  try {
    $app.newMailClient().send(msg);
  } catch (err) {
    $app
      .logger()
      .error("booking notify email failed", "to", NOTIFY_TO, "err", String(err));
  }

  e.next();
}, "bookings");
