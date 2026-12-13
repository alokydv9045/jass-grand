import { NextRequest, NextResponse } from "next/server";
import { contactSchema } from "@/lib/validation";
import { checkRateLimit } from "@/lib/rate-limit";

export async function POST(request: NextRequest) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "anonymous";

  const rate = checkRateLimit(`contact:${ip}`, 5, 60_000);
  if (!rate.allowed) {
    return NextResponse.json(
      {
        success: false,
        message: "Too many requests. Please wait a minute before trying again.",
        data: null,
        meta: { retryAt: rate.resetAt },
      },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      {
        success: false,
        message: "Invalid JSON payload.",
        data: null,
        meta: null,
      },
      { status: 400 },
    );
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0];
    return NextResponse.json(
      {
        success: false,
        message: firstIssue?.message ?? "Validation failed.",
        data: {
          errors: parsed.error.flatten().fieldErrors,
        },
        meta: null,
      },
      { status: 422 },
    );
  }

  const referenceId = `JG-${Date.now().toString(36).toUpperCase()}`;

  return NextResponse.json(
    {
      success: true,
      message: "Your inquiry has been received. Our concierge will respond shortly.",
      data: {
        referenceId,
        inquiryType: parsed.data.inquiryType,
        receivedAt: new Date().toISOString(),
      },
      meta: {
        remainingRequests: rate.remaining,
      },
    },
    { status: 201 },
  );
}
