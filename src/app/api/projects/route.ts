import { NextRequest, NextResponse } from "next/server";
import { getProjects, addOrUpdateProject, deleteProject } from "@/lib/projects";
import { verifySessionToken, validateAndSanitizeProject } from "@/lib/security";

function isAuthenticated(req: NextRequest): boolean {
  // Check HttpOnly session cookie
  const cookieToken = req.cookies.get("rezz_admin_session")?.value;
  if (verifySessionToken(cookieToken)) {
    return true;
  }

  // Fallback check: Authorization Bearer header
  const authHeader = req.headers.get("authorization");
  if (authHeader && authHeader.startsWith("Bearer ")) {
    const bearerToken = authHeader.substring(7).trim();
    if (verifySessionToken(bearerToken)) {
      return true;
    }
  }

  return false;
}

export async function GET() {
  try {
    const projects = await getProjects();
    return NextResponse.json({ success: true, projects });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Internal Error";
    return NextResponse.json({ success: false, error: msg }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  if (!isAuthenticated(req)) {
    return NextResponse.json(
      { success: false, error: "Unauthorized access: invalid or expired session." },
      { status: 401 }
    );
  }

  try {
    const body = await req.json();
    const rawProject = body.project;

    // Strict validation and sanitization
    const validation = validateAndSanitizeProject(rawProject);
    if (!validation.valid || !validation.project) {
      return NextResponse.json(
        { success: false, error: validation.error || "Invalid project data" },
        { status: 400 }
      );
    }

    const updated = await addOrUpdateProject(validation.project);
    return NextResponse.json({ success: true, projects: updated });
  } catch {
    return NextResponse.json(
      { success: false, error: "Malformed JSON payload or unprocessable entity." },
      { status: 400 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  if (!isAuthenticated(req)) {
    return NextResponse.json(
      { success: false, error: "Unauthorized access: invalid or expired session." },
      { status: 401 }
    );
  }

  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id || typeof id !== "string" || !/^[a-zA-Z0-9_-]{2,64}$/.test(id)) {
      return NextResponse.json(
        { success: false, error: "Valid project ID is required." },
        { status: 400 }
      );
    }

    const updated = await deleteProject(id);
    return NextResponse.json({ success: true, projects: updated });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Internal Error";
    return NextResponse.json({ success: false, error: msg }, { status: 500 });
  }
}
