"use client";

import { useEffect, useState } from "react";
import { Project } from "@/data/portfolioData";
import Link from "next/link";
import {
  Shield,
  Plus,
  Trash2,
  Edit3,
  ArrowLeft,
  AlertCircle,
  Eye,
  LogOut,
  Save,
  Sparkles,
  Lock,
} from "lucide-react";
import { ProjectModal } from "@/components/ProjectModal";

const EMPTY_PROJECT: Project = {
  id: "",
  index: "02 / SYSTEM",
  title: "",
  subtitle: "",
  category: "ai",
  featured: false,
  year: "2026",
  summary: "",
  role: "Backend & Systems Engineer",
  impact: [
    { label: "Tick Rate Latency", value: "< 20ms" },
    { label: "Concurrent Sessions", value: "3,000+" },
    { label: "Memory Overhead", value: "< 40MB" },
  ],
  stack: ["Python", "FastAPI", "Redis", "Docker"],
  architectureDiagram: `[Client] ──> [Gateway] ──> [Worker Daemon]`,
  problem: "",
  solution: "",
  highlights: [],
  links: {
    github: "https://github.com/rezzylrn",
    demo: "",
    spec: "",
  },
};

const REFERENCE_TEMPLATE: Project = {
  id: "socket-message-broker",
  index: "02 / SYSTEM",
  title: "Real-time Socket Broker & Agent Router",
  subtitle: "High-frequency packet demuxer with asynchronous Python worker queues",
  category: "distributed",
  featured: true,
  year: "2026",
  summary:
    "Low-overhead message broker synchronizing client state frames with background agent reasoning queues.",
  role: "Backend Systems Architect",
  impact: [
    { label: "Dispatch Latency", value: "< 12ms" },
    { label: "Peak Connections", value: "3,200 nodes" },
    { label: "Memory Overhead", value: "< 32MB" },
  ],
  stack: ["Pawn / C Runtime", "Python", "Redis Streams", "WebSockets"],
  architectureDiagram: `[Inbound Sockets] ──> [Raw Packet Demuxer]
                             │
               ┌─────────────┴─────────────┐
               ▼                           ▼
      [State Synchronizer]        [Task Queue Engine]
      (Deterministic Loops)       (Redis Stream Workers)`,
  problem:
    "High-frequency socket telemetry throttles when background AI agent calls execute synchronously in the main thread.",
  solution:
    "Separated the socket tick-rate loop from the AI worker pool using asynchronous Redis ring buffers and non-blocking worker threads.",
  highlights: [
    "Zero packet drops recorded across peak load benchmarks.",
    "Maintained deterministic 50 FPS tick rate under continuous socket traffic.",
    "Cryptographic packet validation preventing unauthorized command injection.",
  ],
  links: {
    github: "https://github.com/rezzylrn",
    demo: "https://t.me/gracxq",
  },
};

export default function AdminPage() {
  const [passwordInput, setPasswordInput] = useState<string>("");
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
  const [authError, setAuthError] = useState<string>("");
  const [isSubmittingAuth, setIsSubmittingAuth] = useState<boolean>(false);

  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [statusMessage, setStatusMessage] = useState<{ text: string; type: "success" | "error" } | null>(null);

  // Form modal
  const [isFormOpen, setIsFormOpen] = useState<boolean>(false);
  const [editingProject, setEditingProject] = useState<Project>(EMPTY_PROJECT);
  const [rawStackInput, setRawStackInput] = useState<string>("");
  const [rawHighlightsInput, setRawHighlightsInput] = useState<string>("");

  // Preview modal
  const [previewProject, setPreviewProject] = useState<Project | null>(null);

  // Check auth on load
  useEffect(() => {
    checkSession();
  }, []);

  const checkSession = async () => {
    try {
      const res = await fetch("/api/auth/check");
      const data = await res.json();
      if (data.authenticated) {
        setIsAuthenticated(true);
        fetchProjects();
      } else {
        setIsAuthenticated(false);
      }
    } catch {
      setIsAuthenticated(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!passwordInput.trim()) {
      setAuthError("Please enter your passphrase");
      return;
    }

    setIsSubmittingAuth(true);
    setAuthError("");

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: passwordInput.trim() }),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setIsAuthenticated(true);
        setPasswordInput("");
        fetchProjects();
      } else {
        setAuthError(data.error || "Authentication failed");
      }
    } catch {
      setAuthError("Network error while authenticating");
    } finally {
      setIsSubmittingAuth(false);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } finally {
      setIsAuthenticated(false);
      setProjects([]);
    }
  };

  const fetchProjects = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/projects");
      const data = await res.json();
      if (data.success) {
        setProjects(data.projects);
      } else {
        setStatusMessage({ text: data.error || "Failed to load projects", type: "error" });
      }
    } catch {
      setStatusMessage({ text: "Network error loading projects", type: "error" });
    } finally {
      setLoading(false);
    }
  };

  const openCreateForm = () => {
    const nextIdx = projects.length + 1;
    setEditingProject({
      ...EMPTY_PROJECT,
      id: `project-${Date.now().toString().slice(-4)}`,
      index: `0${nextIdx} / SYSTEM`,
    });
    setRawStackInput("Python, FastAPI, Redis, Docker");
    setRawHighlightsInput("High-performance daemon\nSub-20ms response\nDeterministic execution");
    setIsFormOpen(true);
  };

  const openEditForm = (proj: Project) => {
    setEditingProject(proj);
    setRawStackInput(proj.stack.join(", "));
    setRawHighlightsInput(proj.highlights.join("\n"));
    setIsFormOpen(true);
  };

  const handleSaveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMessage(null);

    const stack = rawStackInput
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    const highlights = rawHighlightsInput
      .split("\n")
      .map((h) => h.trim())
      .filter(Boolean);

    const projectToSave: Project = {
      ...editingProject,
      stack,
      highlights,
    };

    try {
      const res = await fetch("/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ project: projectToSave }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setProjects(data.projects);
        setIsFormOpen(false);
        setStatusMessage({ text: "Project saved successfully.", type: "success" });
      } else {
        setStatusMessage({ text: data.error || "Failed to save project.", type: "error" });
      }
    } catch {
      setStatusMessage({ text: "Error submitting project data.", type: "error" });
    }
  };

  const handleDeleteProject = async (id: string, title: string) => {
    if (!confirm(`Remove "${title}" from catalog?`)) return;

    try {
      const res = await fetch(`/api/projects?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setProjects(data.projects);
        setStatusMessage({ text: `Project "${title}" removed.`, type: "success" });
      } else {
        setStatusMessage({ text: data.error || "Failed to delete project.", type: "error" });
      }
    } catch {
      setStatusMessage({ text: "Network error during deletion.", type: "error" });
    }
  };

  const loadReferenceTemplate = () => {
    const nextIdx = projects.length + 1;
    setEditingProject({
      ...REFERENCE_TEMPLATE,
      id: `system-node-${Date.now().toString().slice(-4)}`,
      index: `0${nextIdx} / SYSTEM`,
    });
    setRawStackInput(REFERENCE_TEMPLATE.stack.join(", "));
    setRawHighlightsInput(REFERENCE_TEMPLATE.highlights.join("\n"));
  };

  // Loading state
  if (isAuthenticated === null) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-zinc-950 text-zinc-400 font-mono text-xs">
        Checking session...
      </div>
    );
  }

  // 1. Password Gate (Quiet, Clean, Non-aggressive)
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6 bg-zinc-950 text-zinc-100">
        <div className="w-full max-w-sm p-8 rounded-xl border border-zinc-800/80 bg-zinc-900/40 backdrop-blur-sm shadow-xl">
          <div className="flex items-center gap-2 mb-3 text-zinc-400 text-xs font-mono">
            <Lock className="w-3.5 h-3.5 text-zinc-400" />
            <span>Admin Authentication</span>
          </div>

          <h1 className="text-xl font-medium tracking-tight text-white mb-2">
            Project Dashboard
          </h1>

          <p className="text-xs text-zinc-400 mb-6 leading-relaxed">
            Enter your passphrase to manage portfolio projects.
          </p>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <input
                type="password"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                placeholder="Passphrase"
                className="w-full px-3.5 py-2.5 rounded-lg bg-zinc-950 border border-zinc-800 text-white text-sm focus:outline-none focus:border-zinc-600 transition-colors"
                autoFocus
                disabled={isSubmittingAuth}
              />
            </div>

            {authError && (
              <div className="p-2.5 rounded-lg border border-rose-900/40 bg-rose-950/20 text-rose-300 text-xs flex items-center gap-2">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{authError}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmittingAuth}
              className="w-full py-2.5 rounded-lg bg-zinc-100 text-zinc-950 hover:bg-white text-xs font-medium tracking-wide transition-colors cursor-pointer disabled:opacity-50"
            >
              {isSubmittingAuth ? "Verifying..." : "Sign in"}
            </button>
          </form>

          <div className="mt-6 pt-4 border-t border-white/[0.06] text-center">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs text-zinc-500 hover:text-zinc-300 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to website</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // 2. Admin Dashboard (Calm & Elegant)
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 py-12 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 mb-8 border-b border-white/[0.06]">
          <div>
            <div className="text-xs text-zinc-400 font-mono mb-1">
              Gracious • Portfolio Management
            </div>
            <h1 className="text-2xl font-medium tracking-tight text-white">
              Projects & Case Studies
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-zinc-800 text-xs text-zinc-400 hover:text-white hover:border-zinc-700 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>View website</span>
            </Link>

            <button
              onClick={openCreateForm}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-zinc-100 text-zinc-950 hover:bg-white text-xs font-medium transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>New project</span>
            </button>

            <button
              onClick={handleLogout}
              className="p-1.5 rounded-lg border border-zinc-800 text-zinc-500 hover:text-rose-400 hover:border-rose-900 transition-colors cursor-pointer"
              title="Sign out"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Status Alerts */}
        {statusMessage && (
          <div
            className={`p-3 rounded-lg border mb-6 text-xs flex items-center justify-between ${
              statusMessage.type === "success"
                ? "border-emerald-900/40 bg-emerald-950/20 text-emerald-300"
                : "border-rose-900/40 bg-rose-950/20 text-rose-300"
            }`}
          >
            <span>{statusMessage.text}</span>
            <button
              onClick={() => setStatusMessage(null)}
              className="text-zinc-500 hover:text-zinc-300"
            >
              ✕
            </button>
          </div>
        )}

        {/* Project List */}
        <div className="space-y-4 mb-12">
          <div className="flex items-center justify-between text-xs text-zinc-500 font-mono pb-2">
            <span>PROJECTS ({projects.length})</span>
            <span>STANDARD PORTFOLIO FORMAT</span>
          </div>

          {projects.length === 0 && !loading && (
            <div className="p-12 text-center border border-dashed border-zinc-800/80 rounded-xl">
              <p className="text-zinc-400 text-sm mb-4">No projects listed yet.</p>
              <button
                onClick={openCreateForm}
                className="px-4 py-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-xs transition-colors"
              >
                Create your first project
              </button>
            </div>
          )}

          {projects.map((proj) => (
            <div
              key={proj.id}
              className="p-5 rounded-xl border border-white/[0.06] bg-zinc-900/30 hover:border-zinc-750 transition-all flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="space-y-1.5 max-w-2xl">
                <div className="flex items-center gap-2.5 text-xs text-zinc-500 font-mono">
                  <span className="text-zinc-400">{proj.index}</span>
                  <span>•</span>
                  <span className="uppercase">{proj.category}</span>
                  <span>•</span>
                  <span>{proj.year}</span>
                  {proj.featured && (
                    <span className="px-2 py-0.2 rounded-full border border-amber-500/30 text-amber-400 text-[10px]">
                      Featured
                    </span>
                  )}
                </div>

                <h3 className="text-lg font-medium text-white">
                  {proj.title}
                </h3>

                <p className="text-xs text-zinc-400 line-clamp-1">
                  {proj.subtitle}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {proj.stack.map((t, i) => (
                    <span
                      key={i}
                      className="text-[11px] px-2 py-0.5 rounded border border-zinc-800/80 text-zinc-400 font-mono"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2 self-end md:self-center shrink-0">
                <button
                  onClick={() => setPreviewProject(proj)}
                  className="px-3 py-1.5 rounded-lg border border-zinc-800 hover:border-zinc-700 text-zinc-400 hover:text-white text-xs inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Preview</span>
                </button>

                <button
                  onClick={() => openEditForm(proj)}
                  className="px-3 py-1.5 rounded-lg border border-zinc-800 hover:border-zinc-700 text-zinc-300 hover:text-white text-xs inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>Edit</span>
                </button>

                <button
                  onClick={() => handleDeleteProject(proj.id, proj.title)}
                  className="p-1.5 rounded-lg border border-zinc-800 hover:border-rose-900 text-zinc-500 hover:text-rose-400 transition-colors cursor-pointer"
                  title="Delete project"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Guide Card (Calm advice) */}
        <div className="p-6 rounded-xl border border-white/[0.06] bg-zinc-900/20 text-xs text-zinc-400 space-y-2.5">
          <div className="text-zinc-200 font-medium flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>Format Standar Project yang Bagus</span>
          </div>
          <p className="leading-relaxed">
            • <strong>Judul & Subtitle:</strong> Singkat dan jelas (contoh: <em>&ldquo;Hermes Socket Gateway — Real-time event broker&rdquo;</em>).
          </p>
          <p className="leading-relaxed">
            • <strong>Metrik Konkret:</strong> Tulis 2–3 angka performa (contoh: <em>&ldquo;Latency: &lt; 20ms&rdquo;</em>, <em>&ldquo;Concurrency: 5,000 nodes&rdquo;</em>).
          </p>
          <p className="leading-relaxed">
            • <strong>Diagram Sederhana:</strong> Tampilkan alur singkat <code>[Client] ──&gt; [Gateway] ──&gt; [Service]</code>.
          </p>
        </div>
      </div>

      {/* EDIT / CREATE FORM MODAL */}
      {isFormOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm overflow-y-auto">
          <div className="relative w-full max-w-3xl my-8 rounded-xl border border-zinc-800 bg-zinc-950 p-6 sm:p-8 space-y-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-white/[0.06]">
              <div>
                <span className="text-xs text-zinc-500 font-mono">
                  Project Editor
                </span>
                <h2 className="text-xl font-medium text-white">
                  {editingProject.id ? `Edit: ${editingProject.title || "Untitled"}` : "New Project"}
                </h2>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={loadReferenceTemplate}
                  className="px-2.5 py-1.5 rounded-lg border border-amber-500/30 bg-amber-500/10 text-amber-300 hover:bg-amber-500/20 text-xs inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                  title="Isi otomatis dengan template referensi"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Load Template</span>
                </button>

                <button
                  type="button"
                  onClick={() => setIsFormOpen(false)}
                  className="p-1.5 text-zinc-500 hover:text-white"
                >
                  ✕
                </button>
              </div>
            </div>

            <form onSubmit={handleSaveProject} className="space-y-5 text-xs">
              {/* Row 1: ID, Index, Category */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-zinc-400 mb-1 font-mono">ID / SLUG</label>
                  <input
                    type="text"
                    required
                    value={editingProject.id}
                    onChange={(e) => setEditingProject({ ...editingProject, id: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg bg-zinc-900 border border-zinc-800 text-white focus:border-zinc-600 focus:outline-none"
                    placeholder="hermes-agent"
                  />
                </div>

                <div>
                  <label className="block text-zinc-400 mb-1 font-mono">INDEX</label>
                  <input
                    type="text"
                    value={editingProject.index}
                    onChange={(e) => setEditingProject({ ...editingProject, index: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg bg-zinc-900 border border-zinc-800 text-white focus:border-zinc-600 focus:outline-none"
                    placeholder="02 / SYSTEM"
                  />
                </div>

                <div>
                  <label className="block text-zinc-400 mb-1 font-mono">CATEGORY</label>
                  <select
                    value={editingProject.category}
                    onChange={(e) =>
                      setEditingProject({
                        ...editingProject,
                        category: e.target.value as "ai" | "distributed" | "infra",
                      })
                    }
                    className="w-full px-3 py-2 rounded-lg bg-zinc-900 border border-zinc-800 text-white focus:border-zinc-600 focus:outline-none"
                  >
                    <option value="ai">AI & Machine Learning</option>
                    <option value="distributed">Systems & Sockets</option>
                    <option value="infra">Infrastructure</option>
                  </select>
                </div>
              </div>

              {/* Row 2: Title & Subtitle */}
              <div>
                <label className="block text-zinc-400 mb-1 font-mono">TITLE</label>
                <input
                  type="text"
                  required
                  value={editingProject.title}
                  onChange={(e) => setEditingProject({ ...editingProject, title: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg bg-zinc-900 border border-zinc-800 text-white focus:border-zinc-600 focus:outline-none"
                  placeholder="Hermes Agentic Gateway — Distributed State Engine"
                />
              </div>

              <div>
                <label className="block text-zinc-400 mb-1 font-mono">SUBTITLE</label>
                <input
                  type="text"
                  value={editingProject.subtitle}
                  onChange={(e) => setEditingProject({ ...editingProject, subtitle: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg bg-zinc-900 border border-zinc-800 text-white focus:border-zinc-600 focus:outline-none"
                  placeholder="One-line technical description..."
                />
              </div>

              {/* Row 3: Year, Role, Featured */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-zinc-400 mb-1 font-mono">YEAR</label>
                  <input
                    type="text"
                    value={editingProject.year}
                    onChange={(e) => setEditingProject({ ...editingProject, year: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg bg-zinc-900 border border-zinc-800 text-white"
                  />
                </div>
                <div>
                  <label className="block text-zinc-400 mb-1 font-mono">ROLE</label>
                  <input
                    type="text"
                    value={editingProject.role}
                    onChange={(e) => setEditingProject({ ...editingProject, role: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg bg-zinc-900 border border-zinc-800 text-white"
                  />
                </div>
                <div className="flex items-center gap-2 pt-6">
                  <input
                    type="checkbox"
                    id="featured"
                    checked={editingProject.featured}
                    onChange={(e) => setEditingProject({ ...editingProject, featured: e.target.checked })}
                    className="rounded border-zinc-800 text-emerald-500"
                  />
                  <label htmlFor="featured" className="text-zinc-300">
                    Featured project
                  </label>
                </div>
              </div>

              {/* Summary */}
              <div>
                <label className="block text-zinc-400 mb-1 font-mono">SUMMARY</label>
                <textarea
                  rows={2}
                  value={editingProject.summary}
                  onChange={(e) => setEditingProject({ ...editingProject, summary: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg bg-zinc-900 border border-zinc-800 text-white leading-relaxed focus:border-zinc-600 focus:outline-none"
                />
              </div>

              {/* Problem & Solution */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-zinc-400 mb-1 font-mono">CHALLENGE / PROBLEM</label>
                  <textarea
                    rows={4}
                    value={editingProject.problem}
                    onChange={(e) => setEditingProject({ ...editingProject, problem: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg bg-zinc-900 border border-zinc-800 text-white leading-relaxed focus:border-zinc-600 focus:outline-none"
                    placeholder="What challenge needed to be solved?"
                  />
                </div>
                <div>
                  <label className="block text-zinc-400 mb-1 font-mono">ARCHITECTURE / SOLUTION</label>
                  <textarea
                    rows={4}
                    value={editingProject.solution}
                    onChange={(e) => setEditingProject({ ...editingProject, solution: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg bg-zinc-900 border border-zinc-800 text-white leading-relaxed focus:border-zinc-600 focus:outline-none"
                    placeholder="How was the system designed?"
                  />
                </div>
              </div>

              {/* ASCII Diagram */}
              <div>
                <label className="block text-zinc-400 mb-1 font-mono">
                  ARCHITECTURE DIAGRAM (ASCII)
                </label>
                <textarea
                  rows={5}
                  value={editingProject.architectureDiagram || ""}
                  onChange={(e) =>
                    setEditingProject({ ...editingProject, architectureDiagram: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-lg bg-zinc-950 border border-zinc-800 text-emerald-400 font-mono text-xs leading-tight focus:border-zinc-600 focus:outline-none"
                  placeholder="[Client] ──> [Broker] ──> [Service]"
                />
              </div>

              {/* Impact Metrics (3 items) */}
              <div>
                <label className="block text-zinc-400 mb-2 font-mono uppercase">
                  KEY METRICS (UP TO 3)
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[0, 1, 2].map((idx) => {
                    const imp = editingProject.impact[idx] || { label: "", value: "" };
                    return (
                      <div key={idx} className="p-3 rounded-lg border border-white/[0.06] bg-zinc-900/40 space-y-2">
                        <input
                          type="text"
                          placeholder="Value (< 15ms)"
                          value={imp.value}
                          onChange={(e) => {
                            const newImpact = [...editingProject.impact];
                            newImpact[idx] = { ...newImpact[idx], value: e.target.value };
                            setEditingProject({ ...editingProject, impact: newImpact });
                          }}
                          className="w-full px-2.5 py-1 rounded bg-zinc-950 border border-zinc-800 text-white font-medium"
                        />
                        <input
                          type="text"
                          placeholder="Label (Tick Rate)"
                          value={imp.label}
                          onChange={(e) => {
                            const newImpact = [...editingProject.impact];
                            newImpact[idx] = { ...newImpact[idx], label: e.target.value };
                            setEditingProject({ ...editingProject, impact: newImpact });
                          }}
                          className="w-full px-2.5 py-1 rounded bg-zinc-950 border border-zinc-800 text-zinc-400 text-[11px]"
                        />
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Stack & Highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-zinc-400 mb-1 font-mono">
                    TECH STACK (COMMA-SEPARATED)
                  </label>
                  <input
                    type="text"
                    value={rawStackInput}
                    onChange={(e) => setRawStackInput(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-zinc-900 border border-zinc-800 text-white focus:border-zinc-600 focus:outline-none"
                    placeholder="Pawn, Python, Redis, WebSockets, Docker"
                  />
                </div>
                <div>
                  <label className="block text-zinc-400 mb-1 font-mono">
                    HIGHLIGHTS (ONE PER LINE)
                  </label>
                  <textarea
                    rows={3}
                    value={rawHighlightsInput}
                    onChange={(e) => setRawHighlightsInput(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-zinc-900 border border-zinc-800 text-white leading-normal focus:border-zinc-600 focus:outline-none"
                    placeholder="Point 1&#10;Point 2&#10;Point 3"
                  />
                </div>
              </div>

              {/* Links */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-zinc-400 mb-1 font-mono">GITHUB REPO URL</label>
                  <input
                    type="url"
                    value={editingProject.links.github || ""}
                    onChange={(e) =>
                      setEditingProject({
                        ...editingProject,
                        links: { ...editingProject.links, github: e.target.value },
                      })
                    }
                    className="w-full px-3 py-2 rounded-lg bg-zinc-900 border border-zinc-800 text-white focus:border-zinc-600 focus:outline-none"
                    placeholder="https://github.com/rezzylrn/repo"
                  />
                </div>
                <div>
                  <label className="block text-zinc-400 mb-1 font-mono">DEMO / BOT URL</label>
                  <input
                    type="url"
                    value={editingProject.links.demo || ""}
                    onChange={(e) =>
                      setEditingProject({
                        ...editingProject,
                        links: { ...editingProject.links, demo: e.target.value },
                      })
                    }
                    className="w-full px-3 py-2 rounded-lg bg-zinc-900 border border-zinc-800 text-white focus:border-zinc-600 focus:outline-none"
                    placeholder="https://t.me/gracxq"
                  />
                </div>
              </div>

              {/* Submit Buttons */}
              <div className="pt-4 border-t border-white/[0.06] flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsFormOpen(false)}
                  className="px-4 py-2 rounded-lg border border-zinc-800 text-zinc-400 hover:text-white transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-zinc-100 text-zinc-950 hover:bg-white font-medium inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Save Project</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* PREVIEW MODAL */}
      <ProjectModal
        project={previewProject}
        onClose={() => setPreviewProject(null)}
      />
    </div>
  );
}
