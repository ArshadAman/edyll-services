import { NextResponse } from "next/server";

interface DemoRequestBody {
  name?: string;
  email?: string;
  company?: string;
  interest?: string;
  notes?: string;
  consent?: boolean;
}

export async function POST(request: Request) {
  let body: DemoRequestBody;
  try {
    body = (await request.json()) as DemoRequestBody;
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const name = body.name?.trim() ?? "";
  const email = body.email?.trim() ?? "";
  const company = body.company?.trim() ?? "";
  const interest = body.interest?.trim() || "General Architecture Review";
  const notes = body.notes?.trim() || "No additional scope notes provided.";

  if (!name || !email.includes("@") || !company) {
    return NextResponse.json(
      { error: "Name, valid work email, and company are required." },
      { status: 400 }
    );
  }

  if (body.consent !== true) {
    return NextResponse.json(
      {
        error:
          "Consent to our Privacy Policy and Terms & Conditions is required to submit this inquiry.",
      },
      { status: 400 }
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      {
        error:
          "Email service is not configured yet (missing RESEND_API_KEY). Please contact edyllservices@gmail.com directly.",
      },
      { status: 503 }
    );
  }

  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #081B2C; max-width: 600px;">
      <p style="font-size: 12px; text-transform: uppercase; letter-spacing: 0.12em; color: #006D68; font-weight: 700;">
        Edyll Services // New MVP &amp; Software Inquiry
      </p>
      <h2 style="margin: 8px 0 16px; font-size: 20px;">
        New Project Inquiry from ${escapeHtml(name)}
      </h2>
      <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
        <tr>
          <td style="padding: 8px 0; color: #475569; width: 140px;"><strong>Name</strong></td>
          <td style="padding: 8px 0;">${escapeHtml(name)}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; color: #475569;"><strong>Work Email</strong></td>
          <td style="padding: 8px 0;">${escapeHtml(email)}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; color: #475569;"><strong>Company</strong></td>
          <td style="padding: 8px 0;">${escapeHtml(company)}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; color: #475569;"><strong>Area of Interest</strong></td>
          <td style="padding: 8px 0;">${escapeHtml(interest)}</td>
        </tr>
      </table>
      <div style="margin-top: 16px; padding: 14px; background: #F4F6F8; border-left: 3px solid #00A8A0;">
        <p style="margin: 0 0 6px; font-size: 12px; text-transform: uppercase; color: #475569;"><strong>Project Scope</strong></p>
        <p style="margin: 0; font-size: 14px; line-height: 1.5;">${escapeHtml(notes)}</p>
      </div>
    </div>
  `;

  const resendResponse = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: "Edyll Services <onboarding@resend.dev>",
      to: ["edyll.services@gmail.com"],
      reply_to: email,
      subject: `[Edyll MVP Inquiry] ${company} — ${interest}`,
      html,
      text: `New Edyll Services MVP Inquiry\n\nName: ${name}\nEmail: ${email}\nCompany/Project: ${company}\nLooking to Build: ${interest}\n\nDetails:\n${notes}`,
    }),
  });

  if (!resendResponse.ok) {
    const errText = await resendResponse.text();
    console.error("Resend API error:", resendResponse.status, errText);
    return NextResponse.json(
      { error: "Unable to deliver request right now. Please try again or email edyllservices@gmail.com." },
      { status: 502 }
    );
  }

  const data = (await resendResponse.json()) as { id?: string };
  return NextResponse.json({ ok: true, id: data.id ?? null });
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}
