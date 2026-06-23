import { clearProjectFromQRs } from "./qrStore";
import { OWNER, getMembers } from "./teamStore";
import { getCurrentUser } from "./sessionStore";

export type SharePermission = "view" | "edit";

export interface ProjectShare {
  userId?: string; // resolved when the email matches a known account
  email: string;
  permission: SharePermission;
}

export interface Project {
  id: string;
  name: string;
  accent: string;
  createdAt: string;
  ownerId: string;
  sharedWith: ProjectShare[];
}

/** owner = creator, edit/view = shared access level, null = no access. */
export type ProjectAccess = "owner" | "edit" | "view" | null;

const KEY = "dqr_projects";

const ACCENTS = [
  "#4f6bed", "#009de2", "#16a34a", "#f59e0b",
  "#ef4444", "#8b5cf6", "#db2777", "#0d9488",
];

/** Back-fill fields added after the first version so old data keeps working. */
function normalize(p: Partial<Project> & { id: string; name: string; accent: string; createdAt: string }): Project {
  return {
    id: p.id,
    name: p.name,
    accent: p.accent,
    createdAt: p.createdAt,
    ownerId: p.ownerId ?? OWNER.id,
    sharedWith: Array.isArray(p.sharedWith) ? p.sharedWith : [],
  };
}

export function getProjects(): Project[] {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || "[]");
    return Array.isArray(raw) ? raw.map(normalize) : [];
  } catch {
    return [];
  }
}

export function getProject(id: string): Project | null {
  return getProjects().find((p) => p.id === id) ?? null;
}

function persist(list: Project[]) {
  localStorage.setItem(KEY, JSON.stringify(list));
}

export function addProject(name: string): Project {
  const list = getProjects();
  const project: Project = {
    id: crypto.randomUUID(),
    name: name.trim(),
    accent: ACCENTS[list.length % ACCENTS.length],
    createdAt: new Date().toISOString(),
    ownerId: getCurrentUser().id,
    sharedWith: [],
  };
  list.unshift(project);
  persist(list);
  return project;
}

export function renameProject(id: string, name: string) {
  persist(getProjects().map((p) => (p.id === id ? { ...p, name: name.trim() } : p)));
}

export function deleteProject(id: string) {
  clearProjectFromQRs(id); // QRs return to "All", they are not deleted
  persist(getProjects().filter((p) => p.id !== id));
}

/* ── Sharing ─────────────────────────────────────────────────── */

/** Projects created by the given user. */
export function getOwnedProjects(userId: string): Project[] {
  return getProjects().filter((p) => p.ownerId === userId);
}

/** Projects shared with the given email (the "Shared with me" set). */
export function getSharedProjects(email: string): Project[] {
  const e = email.toLowerCase();
  return getProjects().filter((p) => p.sharedWith.some((s) => s.email.toLowerCase() === e));
}

/** What can this user do with this project? */
export function getProjectAccess(project: Project, user: { id: string; email: string }): ProjectAccess {
  if (project.ownerId === user.id) return "owner";
  const share = project.sharedWith.find((s) => s.email.toLowerCase() === user.email.toLowerCase());
  return share ? share.permission : null;
}

/** Add a share (or update the permission if the email is already shared with). */
export function shareProject(projectId: string, email: string, permission: SharePermission) {
  const list = getProjects();
  const project = list.find((p) => p.id === projectId);
  if (!project) return;
  const clean = email.trim();
  const e = clean.toLowerCase();
  const member = getMembers().find((m) => m.email.toLowerCase() === e);
  const existing = project.sharedWith.find((s) => s.email.toLowerCase() === e);
  if (existing) {
    existing.permission = permission;
    existing.email = clean;
    if (member) existing.userId = member.id;
  } else {
    project.sharedWith.push({ email: clean, permission, userId: member?.id });
  }
  persist(list);
}

export function updateShare(projectId: string, email: string, permission: SharePermission) {
  const list = getProjects();
  const project = list.find((p) => p.id === projectId);
  if (!project) return;
  const share = project.sharedWith.find((s) => s.email.toLowerCase() === email.toLowerCase());
  if (share) {
    share.permission = permission;
    persist(list);
  }
}

export function revokeShare(projectId: string, email: string) {
  const list = getProjects();
  const project = list.find((p) => p.id === projectId);
  if (!project) return;
  project.sharedWith = project.sharedWith.filter((s) => s.email.toLowerCase() !== email.toLowerCase());
  persist(list);
}
