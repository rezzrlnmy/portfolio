import { NextRequest, NextResponse } from "next/server";
import { verifySessionToken } from "@/lib/security";

export async function GET(req: NextRequest) {
  const token = req.cookies.get("rezz_admin_session")?.value;
  const isAuthenticated = verifySessionToken(token);

  return NextResponse.json({
    authenticated: isAuthenticated,
  });
}
