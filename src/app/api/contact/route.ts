import { randomUUID } from "crypto";
import { appendFile, mkdir } from "fs/promises";
import path from "path";
import { NextRequest, NextResponse } from "next/server";
import { CONTACT_EMAIL } from "@/lib/site";

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  organization?: unknown;
  topic?: unknown;
  message?: unknown;
  companyWebsite?: unknown;
  loadedAt?: unknown;
}

const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 8;
const rateLimitStore = new Map<string, number[]>();

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip") || "unknown";
}

function isRateLimited(ip: string, now: number): boolean {
  const recent = (rateLimitStore.get(ip) || []).filter(
    (timestamp) => now - timestamp < RATE_WINDOW_MS
  );
  if (recent.length >= RATE_MAX_REQUESTS) {
    rateLimitStore.set(ip, recent);
    return true;
  }
  recent.push(now);
  rateLimitStore.set(ip, recent);
  return false;
}

function cleanSingleLine(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value.replace(/[\r\n]+/g, " ").trim().slice(0, maxLength);
}

function cleanMultiline(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}

export async function POST(request: NextRequest) {
  const now = Date.now();
  const ip = getClientIp(request);

  if (isRateLimited(ip, now)) {
    return NextResponse.json(
      {
        ok: false,
        error: "Too many inquiry attempts from this connection. Please wait a few minutes.",
      },
      { status: 429 }
    );
  }

  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  // Honeypot anti-spam check
  if (typeof body.companyWebsite === "string" && body.companyWebsite.trim().length > 0) {
    return NextResponse.json(
      { ok: false, error: "Unable to process submission." },
      { status: 400 }
    );
  }

  // Reject instant automated submissions (< 250ms between mount and submit)
  if (typeof body.loadedAt === "number" && now - body.loadedAt < 250) {
    return NextResponse.json(
      {
        ok: false,
        error: "Submission rejected by automated-request protection. Please try again.",
      },
      { status: 400 }
    );
  }

  const name = cleanSingleLine(body.name, 120);
  const email = cleanSingleLine(body.email, 254);
  const organization = cleanSingleLine(body.organization, 160);
  const topic = cleanSingleLine(body.topic, 160);
  const message = cleanMultiline(body.message, 4000);

  const fieldErrors: Record<string, string> = {};
  if (name.length < 2) {
    fieldErrors.name = "Please enter your full name (at least 2 characters).";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    fieldErrors.email = "Please enter a valid email address.";
  }
  if (topic.length < 3) {
    fieldErrors.topic = "Please select an inquiry area.";
  }
  if (message.length < 20) {
    fieldErrors.message =
      "Please provide a brief outline of your inquiry (at least 20 characters).";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please correct the highlighted fields and try again.",
        fieldErrors,
      },
      { status: 422 }
    );
  }

  const referenceId = `CM-${randomUUID().slice(0, 8).toUpperCase()}`;
  const resendApiKey = process.env.RESEND_API_KEY?.trim();

  if (resendApiKey) {
    const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || CONTACT_EMAIL;
    const fromEmail =
      process.env.CONTACT_FROM_EMAIL?.trim() || "Portfolio Inquiry <onboarding@resend.dev>";

    try {
      const resendResponse = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: email,
          subject: `[Portfolio Inquiry · ${referenceId}] ${topic}`,
          text: [
            `Reference: ${referenceId}`,
            `Name: ${name}`,
            `Email: ${email}`,
            organization ? `Organization: ${organization}` : null,
            `Topic: ${topic}`,
            "",
            "Message:",
            message,
          ]
            .filter(Boolean)
            .join("\n"),
        }),
      });

      if (!resendResponse.ok) {
        return NextResponse.json(
          {
            ok: false,
            error:
              "Email delivery service rejected the request. Please contact cliffnyandusi3@gmail.com directly.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json(
        { ok: true, referenceId, deliveryMode: "email" },
        { status: 201 }
      );
    } catch {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Could not reach the email delivery service. Please contact cliffnyandusi3@gmail.com directly.",
        },
        { status: 502 }
      );
    }
  }

  if (process.env.NODE_ENV === "production") {
    return NextResponse.json(
      {
        ok: false,
        error:
          "The contact form is not configured for email delivery. Please contact cliffnyandusi3@gmail.com directly.",
      },
      { status: 503 }
    );
  }

  // Local/unconfigured-SMTP fallback: persist validated inquiry securely in .data/
  const dataDir = path.join(process.cwd(), ".data");
  const logFile = path.join(dataDir, "contact-submissions.ndjson");
  const record = {
    referenceId,
    submittedAt: new Date(now).toISOString(),
    name,
    email,
    organization: organization || null,
    topic,
    message,
  };

  await mkdir(dataDir, { recursive: true });
  await appendFile(logFile, `${JSON.stringify(record)}\n`, "utf8");

  return NextResponse.json(
    { ok: true, referenceId, deliveryMode: "queued" },
    { status: 201 }
  );
}
