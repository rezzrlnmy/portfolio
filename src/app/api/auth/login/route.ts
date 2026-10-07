import { NextRequest, NextResponse } from "next/server";
import {
  verifyAdminPassword,
  createSessionToken,
  checkRateLimit,
  recordFailedAttempt,
  clearRateLimit,
} from "@/lib/security";

function getClientIp(req: NextRequest): string {
  const trustProxy = process.env.TRUST_PROXY === "true";
  if (trustProxy) {
    const forwarded = req.headers.get("x-forwarded-for");
    if (forwarded) {
      return forwarded.split(",")[0].trim();
    }
    const realIp = req.headers.get("x-real-ip");
    if (realIp) {
      return realIp.trim();
    }
  }
  return (req as unknown as { ip?: string }).ip || "127.0.0.1";
}

export async function POST(req: NextRequest) {
  const ip = getClientIp(req);

  // Check Rate Limiting
  const rateLimit = checkRateLimit(ip);
  if (!rateLimit.allowed) {
    return NextResponse.json(
      {
        success: false,
        error: `Too many failed attempts. Locked out for security. Please retry in ${rateLimit.retryAfterSeconds} seconds.`,
      },
      {
        status: 429,
        headers: { "Retry-After": (rateLimit.retryAfterSeconds || 60).toString() },
      }
    );
  }

  try {
    const body = await req.json();
    const { password } = body;

    if (!password || typeof password !== "string") {
      recordFailedAttempt(ip);
      return NextResponse.json(
        { success: false, error: "Password is required" },
        { status: 400 }
      );
    }

    const isValid = verifyAdminPassword(password);
    if (!isValid) {
      recordFailedAttempt(ip);
      const updatedLimit = checkRateLimit(ip);
      return NextResponse.json(
        {
          success: false,
          error: `Invalid passphrase. ${updatedLimit.remainingAttempts} attempt(s) remaining.`,
        },
        { status: 401 }
      );
    }

    // Success: Reset rate limit & create secure session
    clearRateLimit(ip);
    const token = createSessionToken();

    const response = NextResponse.json({ success: true, message: "Authenticated" });
    response.cookies.set("rezz_admin_session", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      maxAge: 7 * 24 * 60 * 60, // 7 days
    });

    return response;
  } catch {
    return NextResponse.json(
      { success: false, error: "Malformed request payload" },
      { status: 400 }
    );
  }
}
