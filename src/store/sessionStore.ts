import { OWNER, type TeamMember } from "./teamStore";

/**
 * The currently "signed-in" user for this demo. There is no real auth, so the
 * identity is just persisted in localStorage and can be switched from the
 * sidebar. Identity is keyed on email — that's what project shares match on.
 */
export interface SessionUser {
  id: string;
  name: string;
  email: string;
  avatarColor: string;
}

const KEY = "dqr_current_user";

export function getCurrentUser(): SessionUser {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return JSON.parse(raw) as SessionUser;
  } catch {
    /* fall through to default */
  }
  return { id: OWNER.id, name: OWNER.name, email: OWNER.email, avatarColor: OWNER.avatarColor };
}

export function setCurrentUser(user: SessionUser) {
  localStorage.setItem(KEY, JSON.stringify(user));
}

export function toSessionUser(m: TeamMember): SessionUser {
  return { id: m.id, name: m.name, email: m.email, avatarColor: m.avatarColor };
}
