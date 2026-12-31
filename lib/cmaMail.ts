import type { CmaJob } from "@/lib/cma";

/**
 * Email to the officer when a CMA request changes state (2026-12-25).
 *
 * Sent through Resend from the site's own address. Off until both Netlify env
 * vars are set: RESEND_API_KEY and CMA_MAIL_FROM (e.g. "Why Today CMA <cma@whytoday.in>",
 * on a domain verified in Resend). Without a verified domain Resend only
 * delivers to the account owner's own address.
 *
 * Replies go to CMA_MAIL_REPLY_TO (default whytoday.in@gmail.com).
 *
 * Privacy: the email carries only the borrower pseudonym and a link to
 * whytoday.in/cma. No figures, files or the officer's notes.
 */
export type CmaMailKind = "needs_info" | "done" | "failed";

const SITE = process.env.CMA_SITE_URL || "https://whytoday.in";
// whytoday.in has no mailbox, so officers' replies go to the team's Gmail.
const REPLY_TO = process.env.CMA_MAIL_REPLY_TO || "whytoday.in@gmail.com";

function esc(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] as string);
}

function content(job: CmaJob, kind: CmaMailKind): { subject: string; lead: string; button: string } {
  const who = job.pseudoName;
  if (kind === "needs_info") {
    const n = job.questions?.length || 0;
    return {
      subject: `${n} question${n === 1 ? "" : "s"} on your CMA request (${who})`,
      lead: `A few details are needed before the CMA for <b>${esc(who)}</b> can be prepared. Answer them on the CMA page (it takes a minute on your phone), and the CMA will be prepared in the next run.`,
      button: "Answer the questions",
    };
  }
  if (kind === "done") {
    return {
      subject: `Your CMA is ready (${who})`,
      lead: `The CMA for <b>${esc(who)}</b> is ready. Download it from the CMA page, and check the notes and figures before using it.`,
      button: "Open the CMA page",
    };
  }
  return {
    subject: `Your CMA request needs attention (${who})`,
    lead: `The CMA for <b>${esc(who)}</b> could not be prepared. The reason is shown on the CMA page.`,
    button: "See what is needed",
  };
}

/** Send the status email. Never throws; returns what happened, for the caller's log. */
export async function sendCmaMail(job: CmaJob, kind: CmaMailKind): Promise<"sent" | "off" | "skipped" | "error"> {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.CMA_MAIL_FROM;
  if (!key || !from) return "off";
  if (!job.email) return "skipped";
  // One email per state change: re-sending the same status (e.g. a retried call) sends nothing.
  // A CMA rebuilt for a scenario the officer sent is a new "done" (2026-12-31).
  const stamp = `${kind}:${kind === "needs_info" ? (job.questions || []).map((q) => q.id).join(",") : kind === "done" ? job.scenario?.sentAt || "" : ""}`;
  if (job.mailed === stamp) return "skipped";
  const c = content(job, kind);
  const link = `${SITE}/cma`;
  const html = `<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.5;color:#1f2937;max-width:520px">
  <p style="margin:0 0 6px;font-size:13px;color:#6b7280">Why Today · CMA preparation</p>
  <p>${c.lead}</p>
  <p style="margin:22px 0"><a href="${link}" style="background:#1e3a5f;color:#fff;text-decoration:none;padding:12px 20px;border-radius:10px;display:inline-block;font-weight:bold">${c.button}</a></p>
  <p style="font-size:12.5px;color:#6b7280">Sign in with this email address to see the request. Files are deleted 7 days after the request was made.</p>
</div>`;
  const text = `${c.lead.replace(/<[^>]+>/g, "")}\n\n${c.button}: ${link}`;
  try {
    const ctl = new AbortController();
    const t = setTimeout(() => ctl.abort(), 8000);
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to: job.email, reply_to: REPLY_TO, subject: c.subject, html, text }),
      signal: ctl.signal,
    });
    clearTimeout(t);
    if (!r.ok) {
      console.error("cma mail", r.status, (await r.text()).slice(0, 200));
      return "error";
    }
    job.mailed = stamp;
    return "sent";
  } catch (e) {
    console.error("cma mail", e instanceof Error ? e.message : e);
    return "error";
  }
}
