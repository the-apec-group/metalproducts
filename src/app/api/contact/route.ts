import { NextResponse } from "next/server";
import { reportToEnterpriseIntake } from "@/lib/enterpriseIntake";
import { checkRateLimit, getClientIp } from "@/lib/rateLimit";
import {
  CLIENT_JS_TOKEN,
  MIN_FORM_FILL_MS,
  containsGibberish,
  isSuspiciousEmail,
} from "@/lib/spamFilter";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DEFAULT_FORMSPREE_URL = "https://formspree.io/f/mrbyzkvg";

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const userAgent = request.headers.get("user-agent") || null;
  const { allowed, retryAfterSeconds } = checkRateLimit(`mp-contact:${ip}`, 3, 60_000);

  if (!allowed) {
    return NextResponse.json(
      { error: `Please wait ${retryAfterSeconds}s before submitting another inquiry.` },
      { status: 429, headers: { "Retry-After": String(retryAfterSeconds) } },
    );
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const formspreeUrl =
    process.env.FORMSPREE_CONTACT_URL?.trim() || DEFAULT_FORMSPREE_URL;

  const cleanStr = (v: unknown) => (typeof v === "string" ? v.trim() : "");
  const firstName = cleanStr(body.firstName);
  const lastName = cleanStr(body.lastName);
  const fullName = [firstName, lastName].filter(Boolean).join(" ").trim();
  const email = cleanStr(body.email);
  const phone = cleanStr(body.phone);
  const company = cleanStr(body.company);
  const message = cleanStr(body.message);

  // 1. Honeypot trap
  const gotcha = cleanStr(body._gotcha);
  const website = cleanStr(body.website);
  if (gotcha.length > 0 || website.length > 0) {
    await reportToEnterpriseIntake({
      site: "metalproductsusa.com",
      formName: "contact",
      formspreeUrl,
      status: "spam",
      spamReason: "honeypot",
      forwardedToFormspree: false,
      senderName: fullName || null,
      senderEmail: email || null,
      senderPhone: phone || null,
      company: company || null,
      message: message || null,
      payload: { firstName, lastName, email, phone, company, message },
      ipAddress: ip,
      userAgent,
    });
    return NextResponse.json({ ok: true });
  }

  // 2. Client JS token + minimum fill-time trap
  const jsToken = typeof body._jsToken === "string" ? body._jsToken : "";
  const elapsedMs =
    typeof body._elapsedMs === "number" ? body._elapsedMs : Number(body._elapsedMs);
  if (
    jsToken !== CLIENT_JS_TOKEN ||
    !Number.isFinite(elapsedMs) ||
    elapsedMs < MIN_FORM_FILL_MS
  ) {
    await reportToEnterpriseIntake({
      site: "metalproductsusa.com",
      formName: "contact",
      formspreeUrl,
      status: "spam",
      spamReason: "fast_submit_or_missing_js_token",
      forwardedToFormspree: false,
      senderName: fullName || null,
      senderEmail: email || null,
      senderPhone: phone || null,
      company: company || null,
      message: message || null,
      payload: { firstName, lastName, email, phone, company, message },
      ipAddress: ip,
      userAgent,
    });
    return NextResponse.json({ ok: true });
  }

  if (!firstName || !lastName || fullName.length > 120) {
    return NextResponse.json(
      { error: "Please provide your first and last name." },
      { status: 400 },
    );
  }
  if (!email || email.length > 150 || !EMAIL_REGEX.test(email)) {
    return NextResponse.json(
      { error: "Please provide a valid email address." },
      { status: 400 },
    );
  }
  if (!message || message.length > 2000) {
    return NextResponse.json(
      { error: "Please include your inquiry message (max 2,000 characters)." },
      { status: 400 },
    );
  }

  // 3. Anti-spam payload heuristics
  const suspiciousEmail = isSuspiciousEmail(email);
  const gibberishPayload =
    containsGibberish(firstName) ||
    containsGibberish(lastName) ||
    containsGibberish(company) ||
    containsGibberish(message);
  if (suspiciousEmail || gibberishPayload) {
    await reportToEnterpriseIntake({
      site: "metalproductsusa.com",
      formName: "contact",
      formspreeUrl,
      status: "spam",
      spamReason: suspiciousEmail ? "suspicious_email" : "gibberish_payload",
      forwardedToFormspree: false,
      senderName: fullName,
      senderEmail: email,
      senderPhone: phone || null,
      company: company || null,
      message,
      payload: { firstName, lastName, email, phone, company, message },
      ipAddress: ip,
      userAgent,
    });
    return NextResponse.json({ ok: true });
  }

  const outboundPayload = {
    firstName,
    lastName,
    email,
    phone,
    company,
    message,
  };

  try {
    const upstream = await fetch(formspreeUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(outboundPayload),
    });

    if (!upstream.ok) {
      return NextResponse.json(
        { error: "Oops! Something went wrong." },
        { status: 502 },
      );
    }

    await reportToEnterpriseIntake({
      site: "metalproductsusa.com",
      formName: "contact",
      formspreeUrl,
      status: "clean",
      forwardedToFormspree: true,
      senderName: fullName,
      senderEmail: email,
      senderPhone: phone || null,
      company: company || null,
      message,
      payload: outboundPayload,
      ipAddress: ip,
      userAgent,
    });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Network error. Please try again." },
      { status: 502 },
    );
  }
}
