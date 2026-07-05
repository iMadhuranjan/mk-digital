import { Resend } from "resend";

const NOTIFY_EMAIL = "heymkdigital@gmail.com";
const FROM_EMAIL = "MK Digital Leads <admin@mkdigital.co.in>";

export interface LeadEmailData {
  name: string;
  email: string;
  phone: string;
  message: string;
  source: string;
  serviceName?: string;
  selectedPlan?: string;
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function row(label: string, value?: string): string {
  if (!value) return "";
  return `
    <tr>
      <td style="padding:10px 0;border-bottom:1px solid #2a2a2a;color:#888;font-size:12px;text-transform:uppercase;letter-spacing:0.06em;width:120px;vertical-align:top;">${label}</td>
      <td style="padding:10px 0;border-bottom:1px solid #2a2a2a;color:#f0f0f0;font-size:14px;vertical-align:top;">${escapeHtml(value)}</td>
    </tr>`;
}

function buildHtml(data: LeadEmailData): string {
  return `
  <div style="background:#0a0a0a;padding:32px 16px;font-family:Arial,Helvetica,sans-serif;">
    <div style="max-width:560px;margin:0 auto;background:#141212;border:1px solid rgba(249,115,22,0.25);border-radius:16px;overflow:hidden;">
      <div style="height:3px;background:linear-gradient(to right,#f97316,rgba(249,115,22,0.1));"></div>
      <div style="padding:28px 28px 8px;">
        <p style="margin:0 0 6px;color:#f97316;font-size:11px;text-transform:uppercase;letter-spacing:0.2em;font-weight:700;">New Lead</p>
        <h1 style="margin:0 0 20px;color:#fff;font-size:22px;font-weight:900;">${escapeHtml(data.name)} wants to get in touch</h1>
        <table style="width:100%;border-collapse:collapse;">
          ${row("Name", data.name)}
          ${row("Email", data.email)}
          ${row("Phone", data.phone)}
          ${row("Source", data.source)}
          ${row("Service", data.serviceName)}
          ${row("Plan", data.selectedPlan)}
        </table>
        <div style="margin-top:20px;">
          <p style="margin:0 0 6px;color:#888;font-size:12px;text-transform:uppercase;letter-spacing:0.06em;">Message</p>
          <p style="margin:0;color:#f0f0f0;font-size:14px;line-height:1.6;white-space:pre-wrap;">${escapeHtml(data.message)}</p>
        </div>
      </div>
      <div style="padding:18px 28px;border-top:1px solid rgba(255,255,255,0.06);">
        <p style="margin:0;color:#666;font-size:11px;">Sent automatically from mkdigital.in — reply directly to the lead's email or call their number above.</p>
      </div>
    </div>
  </div>`;
}

/** Emails a new-lead notification. Never throws — a failed email must never block saving the lead itself. */
export async function sendLeadEmail(data: LeadEmailData): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return;

  try {
    const resend = new Resend(apiKey);
    await resend.emails.send({
      from: FROM_EMAIL,
      to: NOTIFY_EMAIL,
      subject: `New lead: ${data.name} (${data.source})`,
      html: buildHtml(data),
    });
  } catch (err) {
    console.error("Failed to send lead notification email:", err);
  }
}
