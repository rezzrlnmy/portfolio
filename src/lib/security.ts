import crypto from "crypto";
import { Project, ProjectImpact, ProjectLinks } from "@/data/portfolioData";

function getEnvConfig(): { sessionSecret: string; adminPassword: string } {
  const sessionSecret = process.env.SESSION_SECRET;
  const adminPassword = process.env.ADMIN_PASSWORD;
  if (!sessionSecret || !adminPassword) {
    throw new Error("Missing required env: SESSION_SECRET and ADMIN_PASSWORD must be set.");
  }
  return { sessionSecret, adminPassword };
}

const { sessionSecret: SESSION_SECRET, adminPassword: ADMIN_PASSWORD } = getEnvConfig();

/**
 * Constant-time string comparison to defend against timing attacks.
 * Hashes both strings with SHA-256 first so buffer lengths are always uniform.
 */
export function timingSafeCompare(a: string, b: string): boolean {
  if (typeof a !== "string" || typeof b !== "string") return false;
  const hash = (s: string) => crypto.createHash("sha256").update(s).digest();
  return crypto.timingSafeEqual(hash(a), hash(b));
}

/**
 * Validates master administrator password using timing-safe comparison.
 */
export function verifyAdminPassword(password: string): boolean {
  return timingSafeCompare(password, ADMIN_PASSWORD);
}

/**
 * Creates an HMAC-SHA256 signed session cookie value.
 * Format: timestamp.randomHex.signature
 */
export function createSessionToken(): string {
  const timestamp = Date.now().toString();
  const random = crypto.randomBytes(16).toString("hex");
  const payload = `${timestamp}:${random}`;
  const signature = crypto
    .createHmac("sha256", SESSION_SECRET)
    .update(payload)
    .digest("hex");
  return `${payload}:${signature}`;
}

/**
 * Verifies the integrity and validity period (7 days) of a session token.
 */
export function verifySessionToken(token: string | undefined | null): boolean {
  if (!token || typeof token !== "string") return false;
  const parts = token.split(":");
  if (parts.length !== 3) return false;

  const [timestampStr, random, signature] = parts;
  const timestamp = parseInt(timestampStr, 10);
  if (isNaN(timestamp)) return false;

  // Max age: 7 days
  const MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000;
  if (Date.now() - timestamp > MAX_AGE_MS || timestamp > Date.now() + 60000) {
    return false;
  }

  const expectedSignature = crypto
    .createHmac("sha256", SESSION_SECRET)
    .update(`${timestampStr}:${random}`)
    .digest("hex");

  return timingSafeCompare(signature, expectedSignature);
}

// In-Memory Rate Limiter for Authentication Attempts
interface RateLimitRecord {
  attempts: number;
  lastAttempt: number;
  lockUntil: number;
}

const rateLimitMap = new Map<string, RateLimitRecord>();
const MAX_ATTEMPTS = 5;
const LOCKOUT_PERIOD_MS = 15 * 60 * 1000; // 15 minutes lockout

export function checkRateLimit(ip: string): {
  allowed: boolean;
  remainingAttempts: number;
  retryAfterSeconds?: number;
} {
  const now = Date.now();
  const record = rateLimitMap.get(ip);

  if (!record) {
    return { allowed: true, remainingAttempts: MAX_ATTEMPTS };
  }

  // Check if locked out
  if (record.lockUntil > now) {
    const retryAfter = Math.ceil((record.lockUntil - now) / 1000);
    return { allowed: false, remainingAttempts: 0, retryAfterSeconds: retryAfter };
  }

  // If lockout expired, reset
  if (record.lockUntil > 0 && record.lockUntil <= now) {
    rateLimitMap.delete(ip);
    return { allowed: true, remainingAttempts: MAX_ATTEMPTS };
  }

  const remaining = Math.max(0, MAX_ATTEMPTS - record.attempts);
  return { allowed: remaining > 0, remainingAttempts: remaining };
}

export function recordFailedAttempt(ip: string): void {
  const now = Date.now();
  const record = rateLimitMap.get(ip) || { attempts: 0, lastAttempt: now, lockUntil: 0 };
  record.attempts += 1;
  record.lastAttempt = now;

  if (record.attempts >= MAX_ATTEMPTS) {
    record.lockUntil = now + LOCKOUT_PERIOD_MS;
  }

  rateLimitMap.set(ip, record);
}

export function clearRateLimit(ip: string): void {
  rateLimitMap.delete(ip);
}

/**
 * Strict URL sanitizer to prevent XSS via javascript: or data: schemes.
 */
export function isSafeUrl(url: string | undefined | null): boolean {
  if (!url || typeof url !== "string") return true; // empty is ok
  const trimmed = url.trim().toLowerCase();
  if (trimmed === "" || trimmed === "#") return true;
  if (
    trimmed.startsWith("https://") ||
    trimmed.startsWith("http://") ||
    trimmed.startsWith("mailto:")
  ) {
    return true;
  }
  return false;
}

/**
 * Validates and sanitizes a project object to prevent injection or invalid schema.
 */
export function validateAndSanitizeProject(raw: unknown): {
  valid: boolean;
  error?: string;
  project?: Project;
} {
  if (!raw || typeof raw !== "object") {
    return { valid: false, error: "Invalid payload: object expected." };
  }

  const p = raw as Record<string, unknown>;

  // Validate ID: alphanumeric, dashes, underscores only (prevents traversal)
  if (typeof p.id !== "string" || !/^[a-zA-Z0-9_-]{2,64}$/.test(p.id)) {
    return {
      valid: false,
      error: "Invalid project ID. Must be 2-64 characters alphanumeric, hyphens, or underscores.",
    };
  }

  // Validate Title
  if (typeof p.title !== "string" || p.title.trim().length === 0 || p.title.length > 120) {
    return { valid: false, error: "Title must be between 1 and 120 characters." };
  }

  // Validate Category
  const allowedCategories = ["ai", "distributed", "infra"];
  const category = (typeof p.category === "string" && allowedCategories.includes(p.category))
    ? (p.category as "ai" | "distributed" | "infra")
    : "ai";

  // Validate Subtitle & Summary
  const subtitle = typeof p.subtitle === "string" ? p.subtitle.slice(0, 200) : "";
  const summary = typeof p.summary === "string" ? p.summary.slice(0, 500) : "";
  const role = typeof p.role === "string" ? p.role.slice(0, 100) : "Systems Engineer";
  const year = typeof p.year === "string" ? p.year.slice(0, 30) : "2026";
  const index = typeof p.index === "string" ? p.index.slice(0, 40) : "01 // SYSTEM";
  const featured = Boolean(p.featured);

  // Validate Problem & Solution
  const problem = typeof p.problem === "string" ? p.problem.slice(0, 1000) : "";
  const solution = typeof p.solution === "string" ? p.solution.slice(0, 1000) : "";
  const architectureDiagram =
    typeof p.architectureDiagram === "string" ? p.architectureDiagram.slice(0, 2500) : "";

  // Validate Stack
  let stack: string[] = [];
  if (Array.isArray(p.stack)) {
    stack = p.stack
      .filter((s): s is string => typeof s === "string")
      .map((s) => s.trim().slice(0, 40))
      .filter((s) => s.length > 0)
      .slice(0, 20);
  }

  // Validate Highlights
  let highlights: string[] = [];
  if (Array.isArray(p.highlights)) {
    highlights = p.highlights
      .filter((h): h is string => typeof h === "string")
      .map((h) => h.trim().slice(0, 300))
      .filter((h) => h.length > 0)
      .slice(0, 10);
  }

  // Validate Impact
  let impact: ProjectImpact[] = [];
  if (Array.isArray(p.impact)) {
    impact = p.impact
      .filter(
        (item): item is { label: string; value: string } =>
          item && typeof item === "object" && typeof item.label === "string" && typeof item.value === "string"
      )
      .map((item) => ({
        label: item.label.slice(0, 40),
        value: item.value.slice(0, 30),
      }))
      .slice(0, 6);
  }

  // Validate Links (enforce safe URLs)
  const rawLinks = (p.links && typeof p.links === "object" ? p.links : {}) as Record<
    string,
    unknown
  >;

  const github = typeof rawLinks.github === "string" ? rawLinks.github.trim() : undefined;
  const demo = typeof rawLinks.demo === "string" ? rawLinks.demo.trim() : undefined;
  const spec = typeof rawLinks.spec === "string" ? rawLinks.spec.trim() : undefined;

  if (!isSafeUrl(github)) return { valid: false, error: "Invalid or unsafe GitHub URL." };
  if (!isSafeUrl(demo)) return { valid: false, error: "Invalid or unsafe Demo URL." };
  if (!isSafeUrl(spec)) return { valid: false, error: "Invalid or unsafe Spec URL." };

  const sanitizedProject: Project = {
    id: p.id,
    index,
    title: p.title.trim(),
    subtitle,
    category,
    featured,
    year,
    summary,
    role,
    impact,
    stack,
    architectureDiagram,
    problem,
    solution,
    highlights,
    links: { github, demo, spec },
  };

  return { valid: true, project: sanitizedProject };
}
