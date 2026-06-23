export type TeamRole = "admin" | "editor" | "viewer";

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: TeamRole | "owner";
  avatarColor: string;
  joinedAt: string;
}

export interface TeamInvite {
  token: string;
  email: string;
  role: TeamRole;
  invitedBy: string;
  createdAt: string;
  status: "pending" | "accepted" | "revoked";
}

const MEMBERS_KEY = "dqr_team_members";
const INVITES_KEY = "dqr_team_invites";

/* The signed-in account that owns this workspace. */
export const OWNER: TeamMember = {
  id: "owner",
  name: "Kushal Adhikari",
  email: "adhikarikushal055@gmail.com",
  role: "owner",
  avatarColor: "#009de2",
  joinedAt: new Date("2026-01-01").toISOString(),
};

const AVATAR_COLORS = ["#7c3aed", "#db2777", "#ea580c", "#0d9488", "#2563eb", "#65a30d"];

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

/* ── Members ─────────────────────────────────────────────────── */
export function getMembers(): TeamMember[] {
  return [OWNER, ...read<TeamMember[]>(MEMBERS_KEY, [])];
}

function setStoredMembers(members: TeamMember[]) {
  localStorage.setItem(MEMBERS_KEY, JSON.stringify(members));
}

export function removeMember(id: string) {
  if (id === OWNER.id) return; // can't remove the owner
  setStoredMembers(read<TeamMember[]>(MEMBERS_KEY, []).filter((m) => m.id !== id));
}

export function updateMemberRole(id: string, role: TeamRole) {
  if (id === OWNER.id) return;
  setStoredMembers(
    read<TeamMember[]>(MEMBERS_KEY, []).map((m) => (m.id === id ? { ...m, role } : m))
  );
}

/* ── Invites ─────────────────────────────────────────────────── */
export function getInvites(): TeamInvite[] {
  return read<TeamInvite[]>(INVITES_KEY, []);
}

function setInvites(invites: TeamInvite[]) {
  localStorage.setItem(INVITES_KEY, JSON.stringify(invites));
}

export function getInvite(token: string): TeamInvite | null {
  return getInvites().find((i) => i.token === token) ?? null;
}

export function createInvite(email: string, role: TeamRole): TeamInvite {
  const invites = getInvites();
  const existing = invites.find(
    (i) => i.email.toLowerCase() === email.toLowerCase() && i.status === "pending"
  );
  if (existing) {
    // refresh role + timestamp instead of duplicating
    existing.role = role;
    existing.createdAt = new Date().toISOString();
    setInvites(invites);
    return existing;
  }
  const invite: TeamInvite = {
    token: crypto.randomUUID().slice(0, 8),
    email: email.trim(),
    role,
    invitedBy: OWNER.name,
    createdAt: new Date().toISOString(),
    status: "pending",
  };
  invites.unshift(invite);
  setInvites(invites);
  return invite;
}

export function resendInvite(token: string) {
  const invites = getInvites();
  const invite = invites.find((i) => i.token === token);
  if (invite) {
    invite.createdAt = new Date().toISOString();
    setInvites(invites);
  }
}

export function revokeInvite(token: string) {
  setInvites(getInvites().filter((i) => i.token !== token));
}

/* Accept flow — the invitee turns into an active member. */
export function acceptInvite(token: string, name: string): TeamMember | null {
  const invites = getInvites();
  const invite = invites.find((i) => i.token === token && i.status === "pending");
  if (!invite) return null;

  const members = read<TeamMember[]>(MEMBERS_KEY, []);
  const member: TeamMember = {
    id: crypto.randomUUID(),
    name: name.trim() || invite.email.split("@")[0],
    email: invite.email,
    role: invite.role,
    avatarColor: AVATAR_COLORS[members.length % AVATAR_COLORS.length],
    joinedAt: new Date().toISOString(),
  };
  members.push(member);
  setStoredMembers(members);

  invite.status = "accepted";
  setInvites(invites.filter((i) => i.token !== token)); // remove from pending list
  return member;
}

export function inviteLink(token: string): string {
  return `${window.location.origin}/join/${token}`;
}

export const ROLE_LABEL: Record<TeamRole | "owner", string> = {
  owner: "Owner",
  admin: "Admin",
  editor: "Editor",
  viewer: "Viewer",
};

export const ROLE_DESC: Record<TeamRole, string> = {
  admin: "Manage QR codes, billing & team members",
  editor: "Create and edit QR codes and analytics",
  viewer: "View QR codes and analytics only",
};
